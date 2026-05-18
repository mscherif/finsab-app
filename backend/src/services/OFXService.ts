import { Repository } from 'typeorm';
import { OFXImport, ImportStatus, Transaction } from '../entities';
import { AppDataSource } from '../database/dataSource';
import { TransactionService } from './TransactionService';

export interface ParsedOFXTransaction {
  date: Date;
  amount: number;
  description: string;
  id: string;
}

export class OFXService {
  private ofxImportRepository: Repository<OFXImport>;
  private transactionService: TransactionService;

  constructor() {
    this.ofxImportRepository = AppDataSource.getRepository(OFXImport);
    this.transactionService = new TransactionService();
  }

  /**
   * Parse OFX file content and extract transactions
   * Supports OFX 1.x and 2.x formats
   */
  parseOFXFile(fileContent: string): ParsedOFXTransaction[] {
    const transactions: ParsedOFXTransaction[] = [];

    // Simple regex-based parsing for common OFX formats
    // In production, use a proper OFX parser library like 'ofxparse'

    // Match STMTTRN blocks (statements transactions)
    const stmttrn = /<STMTTRN>([\s\S]*?)<\/STMTTRN>/gi;
    let match;

    while ((match = stmttrn.exec(fileContent)) !== null) {
      const block = match[1];

      const trntype = /<TRNTYPE>(.+?)<\/TRNTYPE>/i.exec(block);
      const dtposted = /<DTPOSTED>(.+?)<\/DTPOSTED>/i.exec(block);
      const trnamt = /<TRNAMT>(.+?)<\/TRNAMT>/i.exec(block);
      const fitid = /<FITID>(.+?)<\/FITID>/i.exec(block);
      const memo = /<MEMO>(.+?)<\/MEMO>/i.exec(block);

      if (dtposted && trnamt && fitid) {
        const date = this.parseOFXDate(dtposted[1]);
        const amount = Math.abs(parseFloat(trnamt[1]));
        const description = memo ? memo[1].trim() : 'Imported transaction';

        transactions.push({
          date,
          amount,
          description,
          id: fitid[1],
        });
      }
    }

    return transactions;
  }

  private parseOFXDate(dateStr: string): Date {
    // OFX date format: YYYYMMDD or YYYYMMDDHHMMSS
    const year = parseInt(dateStr.substring(0, 4));
    const month = parseInt(dateStr.substring(4, 6)) - 1; // JS months are 0-indexed
    const day = parseInt(dateStr.substring(6, 8));

    return new Date(year, month, day);
  }

  async createImportRecord(budgetId: string, filename: string, transactionCount: number) {
    const ofxImport = this.ofxImportRepository.create({
      budgetId,
      filename,
      transactionCount,
      status: ImportStatus.PREVIEW,
    });

    return await this.ofxImportRepository.save(ofxImport);
  }

  async importTransactions(
    budgetId: string,
    envelopeId: string,
    transactions: ParsedOFXTransaction[]
  ) {
    const imported: Transaction[] = [];
    const errors: string[] = [];

    for (const txn of transactions) {
      try {
        // Check for duplicates based on date, amount, and description
        const existing = await this.transactionService
          .getTransactionsByBudget(budgetId, txn.date, txn.date)
          .then((txns) =>
            txns.find(
              (t) =>
                Number(t.amount) === txn.amount &&
                t.description === txn.description
            )
          );

        if (existing) {
          errors.push(`Duplicate transaction: ${txn.description}`);
          continue;
        }

        const transaction = await this.transactionService.createTransaction(
          budgetId,
          envelopeId,
          txn.amount,
          txn.description,
          txn.date
        );

        imported.push(transaction);
      } catch (error) {
        errors.push(`Failed to import: ${txn.description}`);
      }
    }

    return {
      imported,
      errors,
      successCount: imported.length,
      errorCount: errors.length,
    };
  }

  async updateImportStatus(
    importId: string,
    status: ImportStatus,
    errorMessage?: string
  ) {
    const ofxImport = await this.ofxImportRepository.findOne({
      where: { id: importId },
    });

    if (!ofxImport) {
      throw new Error('Import not found');
    }

    ofxImport.status = status;
    if (errorMessage) {
      ofxImport.errorMessage = errorMessage;
    }

    return await this.ofxImportRepository.save(ofxImport);
  }

  async getImportHistory(budgetId: string) {
    return await this.ofxImportRepository.find({
      where: { budgetId },
      order: { importedAt: 'DESC' },
    });
  }
}
