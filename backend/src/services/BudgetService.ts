import { Repository } from 'typeorm';
import { Budget, BudgetType } from '../entities';
import { AppDataSource } from '../database/dataSource';

export class BudgetService {
  private budgetRepository: Repository<Budget>;

  constructor() {
    this.budgetRepository = AppDataSource.getRepository(Budget);
  }

  async createBudget(
    userId: string,
    name: string,
    monthlyIncome: number,
    budgetStartDate: Date,
    budgetDayOfMonth: number = 1,
    type: BudgetType = BudgetType.PERSONAL
  ) {
    const budget = this.budgetRepository.create({
      name,
      monthlyIncome,
      budgetStartDate,
      budgetDayOfMonth,
      type,
      userId,
    });

    return await this.budgetRepository.save(budget);
  }

  async getBudgetsByUser(userId: string) {
    return await this.budgetRepository.find({
      where: { userId },
      relations: ['envelopes', 'transactions', 'savingsGoals'],
    });
  }

  async getBudgetById(budgetId: string, userId: string) {
    const budget = await this.budgetRepository.findOne({
      where: { id: budgetId, userId },
      relations: ['envelopes', 'transactions', 'savingsGoals'],
    });

    if (!budget) {
      throw new Error('Budget not found');
    }

    return budget;
  }

  async updateBudget(budgetId: string, userId: string, data: Partial<Budget>) {
    const budget = await this.getBudgetById(budgetId, userId);

    Object.assign(budget, data);
    return await this.budgetRepository.save(budget);
  }

  async deleteBudget(budgetId: string, userId: string) {
    const budget = await this.getBudgetById(budgetId, userId);
    await this.budgetRepository.remove(budget);
    return { message: 'Budget deleted successfully' };
  }
}
