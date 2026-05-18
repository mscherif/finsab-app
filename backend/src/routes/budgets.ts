import { Router, Request, Response } from 'express';
import { BudgetService } from '../services/BudgetService';
import { EnvelopeService } from '../services/EnvelopeService';
import { TransactionService } from '../services/TransactionService';
import { SavingsGoalService } from '../services/SavingsGoalService';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.use(authMiddleware);

const budgetService = new BudgetService();
const envelopeService = new EnvelopeService();
const transactionService = new TransactionService();
const savingsGoalService = new SavingsGoalService();

// BUDGET ROUTES
// GET /api/budgets - List all budgets for user
router.get('/', async (req: Request, res: Response) => {
  try {
    const budgets = await budgetService.getBudgetsByUser(req.user!.id);
    res.json(budgets);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/budgets - Create new budget
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, monthlyIncome, budgetStartDate, budgetDayOfMonth, type } = req.body;

    if (!name || !monthlyIncome) {
      return res.status(400).json({ error: 'Name and monthly income are required' });
    }

    const budget = await budgetService.createBudget(
      req.user!.id,
      name,
      monthlyIncome,
      new Date(budgetStartDate),
      budgetDayOfMonth || 1,
      type || 'personal'
    );

    res.status(201).json(budget);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/budgets/:budgetId - Get single budget with relations
router.get('/:budgetId', async (req: Request, res: Response) => {
  try {
    const budget = await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    res.json(budget);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// PUT /api/budgets/:budgetId - Update budget
router.put('/:budgetId', async (req: Request, res: Response) => {
  try {
    const budget = await budgetService.updateBudget(
      req.params.budgetId,
      req.user!.id,
      req.body
    );
    res.json(budget);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/budgets/:budgetId - Delete budget
router.delete('/:budgetId', async (req: Request, res: Response) => {
  try {
    const result = await budgetService.deleteBudget(req.params.budgetId, req.user!.id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ENVELOPE ROUTES
// GET /api/budgets/:budgetId/envelopes
router.get('/:budgetId/envelopes', async (req: Request, res: Response) => {
  try {
    const budget = await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const envelopes = await envelopeService.getEnvelopesByBudget(req.params.budgetId);
    res.json(envelopes);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/budgets/:budgetId/envelopes
router.post('/:budgetId/envelopes', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const { name, limit, color, order } = req.body;

    if (!name || !limit) {
      return res.status(400).json({ error: 'Name and limit are required' });
    }

    const envelope = await envelopeService.createEnvelope(
      req.params.budgetId,
      name,
      limit,
      color || '#000000',
      order || 0
    );

    res.status(201).json(envelope);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/envelopes/:envelopeId
router.put('/:envelopeId/envelopes/:envelopeId', async (req: Request, res: Response) => {
  try {
    const envelope = await envelopeService.updateEnvelope(
      req.params.envelopeId,
      req.body
    );
    res.json(envelope);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/envelopes/:envelopeId
router.delete('/:envelopeId/envelopes/:envelopeId', async (req: Request, res: Response) => {
  try {
    const result = await envelopeService.deleteEnvelope(req.params.envelopeId);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// TRANSACTION ROUTES
// GET /api/budgets/:budgetId/transactions
router.get('/:budgetId/transactions', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const { startDate, endDate } = req.query;

    const transactions = await transactionService.getTransactionsByBudget(
      req.params.budgetId,
      startDate ? new Date(startDate as string) : undefined,
      endDate ? new Date(endDate as string) : undefined
    );

    res.json(transactions);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/transactions
router.post('/:budgetId/transactions', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const { envelopeId, amount, description, date, isChecked, notes, beneficiary } =
      req.body;

    if (!envelopeId || !amount || !description || !date) {
      return res.status(400).json({
        error: 'EnvelopeId, amount, description, and date are required',
      });
    }

    const transaction = await transactionService.createTransaction(
      req.params.budgetId,
      envelopeId,
      amount,
      description,
      new Date(date),
      isChecked || false,
      notes,
      beneficiary
    );

    res.status(201).json(transaction);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/transactions/:transactionId
router.put('/:budgetId/transactions/:transactionId', async (req: Request, res: Response) => {
  try {
    const transaction = await transactionService.updateTransaction(
      req.params.transactionId,
      req.body
    );
    res.json(transaction);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/transactions/:transactionId
router.delete('/:budgetId/transactions/:transactionId', async (req: Request, res: Response) => {
  try {
    const result = await transactionService.deleteTransaction(req.params.transactionId);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// SAVINGS GOALS ROUTES
// GET /api/budgets/:budgetId/savings-goals
router.get('/:budgetId/savings-goals', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const goals = await savingsGoalService.getSavingsGoalsByBudget(req.params.budgetId);
    res.json(goals);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/budgets/:budgetId/savings-goals
router.post('/:budgetId/savings-goals', async (req: Request, res: Response) => {
  try {
    await budgetService.getBudgetById(req.params.budgetId, req.user!.id);
    const { name, targetAmount, monthlyContribution } = req.body;

    if (!name || !targetAmount) {
      return res.status(400).json({ error: 'Name and target amount are required' });
    }

    const goal = await savingsGoalService.createSavingsGoal(
      req.params.budgetId,
      name,
      targetAmount,
      monthlyContribution || 0
    );

    res.status(201).json(goal);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
