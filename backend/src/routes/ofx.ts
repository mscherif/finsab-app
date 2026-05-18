import { Router, Request, Response } from 'express';
import { OFXService, ParsedOFXTransaction } from '../services/OFXService';
import { BudgetService } from '../services/BudgetService';
import { authMiddleware } from '../middleware/auth';
import { ImportStatus } from '../entities';

const router = Router();
router.use(authMiddleware);

const ofxService = new OFXService();
const budgetService = new BudgetService();

// Helper to parse multipart form data (for file upload)
// In production, use multer middleware
declare global {
  namespace Express {
    interface Request {
      file?: {
        buffer: Buffer;
        originalname: string;
        mimetype: string;
      };
    }
  }
}

// POST /api/ofx/upload - Upload and parse OFX file
router.post('/upload', async (req: Request, res: Response) => {
  try {
    const { budgetId, fileContent } = req.body;

    if (!budgetId || !fileContent) {
      return res.status(400).json({ error: 'BudgetId and file content are required' });
    }

    // Verify budget ownership
    await budgetService.getBudgetById(budgetId, req.user!.id);

    // Parse OFX file
    const transactions = ofxService.parseOFXFile(fileContent);

    if (transactions.length === 0) {
      return res.status(400).json({ error: 'No transactions found in OFX file' });
    }

    // Create import record
    const importRecord = await ofxService.createImportRecord(
      budgetId,
      'ofx_import',
      transactions.length
    );

    res.status(201).json({
      importId: importRecord.id,
      transactionCount: transactions.length,
      transactions: transactions.slice(0, 5), // Preview first 5
      message: `Found ${transactions.length} transactions to import`,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/ofx/import/:importId - Confirm and import transactions
router.post('/:importId/confirm', async (req: Request, res: Response) => {
  try {
    const { budgetId, envelopeId, transactionsToImport } = req.body;

    if (!budgetId || !envelopeId) {
      return res
        .status(400)
        .json({ error: 'BudgetId and envelopeId are required' });
    }

    // Verify budget ownership
    await budgetService.getBudgetById(budgetId, req.user!.id);

    // Import transactions
    const result = await ofxService.importTransactions(
      budgetId,
      envelopeId,
      transactionsToImport
    );

    // Update import record status
    await ofxService.updateImportStatus(
      req.params.importId,
      result.errorCount > 0 ? ImportStatus.COMPLETED : ImportStatus.COMPLETED
    );

    res.json({
      successCount: result.successCount,
      errorCount: result.errorCount,
      errors: result.errors,
      message: `Successfully imported ${result.successCount} transactions`,
    });
  } catch (error: any) {
    await ofxService.updateImportStatus(
      req.params.importId,
      ImportStatus.FAILED,
      error.message
    );
    res.status(400).json({ error: error.message });
  }
});

// GET /api/ofx/history/:budgetId - Get import history
router.get('/history/:budgetId', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const history = await ofxService.getImportHistory(req.params.budgetId);
    res.json(history);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
