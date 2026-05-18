import { Repository } from 'typeorm';
import { SavingsGoal } from '../entities';
import { AppDataSource } from '../database/dataSource';

export class SavingsGoalService {
  private savingsGoalRepository: Repository<SavingsGoal>;

  constructor() {
    this.savingsGoalRepository = AppDataSource.getRepository(SavingsGoal);
  }

  async createSavingsGoal(
    budgetId: string,
    name: string,
    targetAmount: number,
    monthlyContribution: number
  ) {
    const goal = this.savingsGoalRepository.create({
      budgetId,
      name,
      targetAmount,
      monthlyContribution,
      currentAmount: 0,
    });

    return await this.savingsGoalRepository.save(goal);
  }

  async getSavingsGoalsByBudget(budgetId: string) {
    return await this.savingsGoalRepository.find({
      where: { budgetId },
    });
  }

  async getSavingsGoalById(goalId: string) {
    const goal = await this.savingsGoalRepository.findOne({
      where: { id: goalId },
    });

    if (!goal) {
      throw new Error('Savings goal not found');
    }

    return goal;
  }

  async updateSavingsGoal(goalId: string, data: Partial<SavingsGoal>) {
    const goal = await this.getSavingsGoalById(goalId);
    Object.assign(goal, data);
    return await this.savingsGoalRepository.save(goal);
  }

  async deleteSavingsGoal(goalId: string) {
    const goal = await this.getSavingsGoalById(goalId);
    await this.savingsGoalRepository.remove(goal);
    return { message: 'Savings goal deleted successfully' };
  }

  async addContribution(goalId: string, amount: number) {
    const goal = await this.getSavingsGoalById(goalId);
    goal.currentAmount = Number(goal.currentAmount) + amount;

    if (goal.currentAmount > goal.targetAmount) {
      goal.currentAmount = goal.targetAmount;
    }

    return await this.savingsGoalRepository.save(goal);
  }

  async withdrawFromGoal(goalId: string, amount: number) {
    const goal = await this.getSavingsGoalById(goalId);
    const newAmount = Number(goal.currentAmount) - amount;

    if (newAmount < 0) {
      throw new Error('Insufficient funds in savings goal');
    }

    goal.currentAmount = newAmount;
    return await this.savingsGoalRepository.save(goal);
  }

  async getGoalProgress(goalId: string) {
    const goal = await this.getSavingsGoalById(goalId);
    const progressPercentage = (Number(goal.currentAmount) / goal.targetAmount) * 100;
    const monthsToGoal = goal.monthlyContribution > 0
      ? Math.ceil((goal.targetAmount - Number(goal.currentAmount)) / goal.monthlyContribution)
      : null;

    return {
      goal,
      progressPercentage: Math.min(progressPercentage, 100),
      monthsToGoal,
    };
  }
}
