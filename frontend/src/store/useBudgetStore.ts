import { create } from 'zustand';

export interface Envelope {
  id: string;
  name: string;
  limit: number;
  color: string;
  order: number;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  isChecked: boolean;
  envelopeId: string;
  notes?: string;
  beneficiary?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
}

export interface Budget {
  id: string;
  name: string;
  monthlyIncome: number;
  budgetStartDate: string;
  budgetDayOfMonth: number;
  type: 'personal' | 'shared';
  envelopes: Envelope[];
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
}

interface BudgetState {
  budgets: Budget[];
  currentBudget: Budget | null;
  isLoading: boolean;
  error: string | null;

  setBudgets: (budgets: Budget[]) => void;
  setCurrentBudget: (budget: Budget) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addBudget: (budget: Budget) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  budgets: [],
  currentBudget: null,
  isLoading: false,
  error: null,

  setBudgets: (budgets) => set({ budgets }),
  setCurrentBudget: (budget) => set({ currentBudget: budget }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  addBudget: (budget) =>
    set((state) => ({
      budgets: [...state.budgets, budget],
    })),

  updateBudget: (id, updatedBudget) =>
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === id ? { ...b, ...updatedBudget } : b
      ),
      currentBudget:
        state.currentBudget?.id === id
          ? { ...state.currentBudget, ...updatedBudget }
          : state.currentBudget,
    })),

  deleteBudget: (id) =>
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== id),
      currentBudget: state.currentBudget?.id === id ? null : state.currentBudget,
    })),
}));
