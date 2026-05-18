import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Envelope } from './Envelope';
import { Budget } from './Budget';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount!: number;

  @Column()
  description!: string;

  @Column({ type: 'date' })
  date!: Date;

  @Column({ default: false })
  isChecked!: boolean;

  @Column({ nullable: true })
  notes?: string;

  @Column({ nullable: true })
  beneficiary?: string;

  @Column({ default: false })
  isReimbursement!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Envelope, (envelope) => envelope.transactions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'envelopeId' })
  envelope!: Envelope;

  @Column()
  envelopeId!: string;

  @ManyToOne(() => Budget, (budget) => budget.transactions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'budgetId' })
  budget!: Budget;

  @Column()
  budgetId!: string;
}
