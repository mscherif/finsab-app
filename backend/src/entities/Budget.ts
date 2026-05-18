import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './User';
import { Envelope } from './Envelope';
import { Transaction } from './Transaction';
import { SavingsGoal } from './SavingsGoal';

export enum BudgetType {
  PERSONAL = 'personal',
  SHARED = 'shared',
}

@Entity('budgets')
export class Budget {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'enum', enum: BudgetType, default: BudgetType.PERSONAL })
  type!: BudgetType;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monthlyIncome!: number;

  @Column({ type: 'date' })
  budgetStartDate!: Date;

  @Column({ default: 1 })
  budgetDayOfMonth!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.budgets, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column()
  userId!: string;

  @OneToMany(() => Envelope, (envelope) => envelope.budget, { cascade: true })
  envelopes!: Envelope[];

  @OneToMany(() => Transaction, (transaction) => transaction.budget, { cascade: true })
  transactions!: Transaction[];

  @OneToMany(() => SavingsGoal, (goal) => goal.budget, { cascade: true })
  savingsGoals!: SavingsGoal[];
}
