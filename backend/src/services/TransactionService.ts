import { Repository, Between } from 'typeorm';
import { Transaction } from '../entities';
import { AppDataSource } from '../database/dataSource';

export class TransactionService {
  private transactionRepository: Repository<Transaction>;

  constructor() {
    this.transactionRepository = AppDataSource.getRepository(Transaction);
  }

  async createTransaction(
    budgetId: string,
    envelopeId: string,
    amount: number,
    description: string,
    date: Date,
    isChecked: boolean = false,
    notes?: string,
    beneficiary?: string
  ) {
    const transaction = this.transactionRepository.create({
      budgetId,
      envelopeId,
      amount,
      description,
      date,
      isChecked,
      notes,
      beneficiary,
    });

    return await this.transactionRepository.save(transaction);
  }

  async getTransactionsByBudget(
    budgetId: string,
    startDate?: Date,
    endDate?: Date
  ) {
    const query = this.transactionRepository
      .createQueryBuilder('transaction')
      .where('transaction.budgetId = :budgetId', { budgetId })
      .leftJoinAndSelect('transaction.envelope', 'envelope')
      .orderBy('transaction.date', 'DESC');

    if (startDate && endDate) {
      query.andWhere('transaction.date BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    }

    return await query.getMany();
  }

  async getTransactionsByEnvelope(envelopeId: string) {
    return await this.transactionRepository.find({
      where: { envelopeId },
      order: { date: 'DESC' },
    });
  }

  async getTransactionById(transactionId: string) {
    const transaction = await this.transactionRepository.findOne({
      where: { id: transactionId },
      relations: ['envelope'],
    });

    if (!transaction) {
      throw new Error('Transaction not found');
    }

    return transaction;
  }

  async updateTransaction(transactionId: string, data: Partial<Transaction>) {
    const transaction = await this.getTransactionById(transactionId);
    Object.assign(transaction, data);
    return await this.transactionRepository.save(transaction);
  }

  async deleteTransaction(transactionId: string) {
    const transaction = await this.getTransactionById(transactionId);
    await this.transactionRepository.remove(transaction);
    return { message: 'Transaction deleted successfully' };
  }

  async getEnvelopeStats(envelopeId: string) {
    const transactions = await this.getTransactionsByEnvelope(envelopeId);
    const totalSpent = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
    const checkedSpent = transactions
      .filter((t) => t.isChecked)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      totalTransactions: transactions.length,
      totalSpent,
      checkedSpent,
    };
  }
}
