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
import { Budget } from './Budget';
import { Transaction } from './Transaction';

@Entity('envelopes')
export class Envelope {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  limit!: number;

  @Column({ default: '#000000' })
  color!: string;

  @Column({ type: 'integer', default: 0 })
  order!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Budget, (budget) => budget.envelopes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'budgetId' })
  budget!: Budget;

  @Column()
  budgetId!: string;

  @OneToMany(() => Transaction, (transaction) => transaction.envelope, { cascade: true })
  transactions!: Transaction[];
}
