import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Budget } from './Budget';

export enum ImportStatus {
  PENDING = 'pending',
  PREVIEW = 'preview',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

@Entity('ofx_imports')
export class OFXImport {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  filename!: string;

  @Column({ type: 'enum', enum: ImportStatus, default: ImportStatus.PENDING })
  status!: ImportStatus;

  @Column({ type: 'integer', default: 0 })
  transactionCount!: number;

  @Column({ nullable: true })
  errorMessage?: string;

  @CreateDateColumn()
  importedAt!: Date;

  @ManyToOne(() => Budget, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'budgetId' })
  budget!: Budget;

  @Column()
  budgetId!: string;
}
