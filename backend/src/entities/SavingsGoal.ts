import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Budget } from './Budget';

export enum FrequencyType {
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly',
  ANNUAL = 'annual',
}

@Entity('savings_goals')
export class SavingsGoal {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  targetAmount!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  currentAmount!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monthlyContribution!: number;

  @Column({ type: 'enum', enum: FrequencyType, default: FrequencyType.MONTHLY })
  frequency!: FrequencyType;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Budget, (budget) => budget.savingsGoals, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'budgetId' })
  budget!: Budget;

  @Column()
  budgetId!: string;
}
