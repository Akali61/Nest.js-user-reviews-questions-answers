import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { EvalAnswer } from '../entities/eval-answer.entity';

export enum EvalStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
}

@Entity('eval_forms')
export class EvalForm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject_user_id: number;

  @Column()
  evaluator_user_id: number;

  @Column({ type: 'enum', enum: EvalStatus, default: EvalStatus.DRAFT })
  status: EvalStatus;

  @OneToMany(() => EvalAnswer, (a) => a.form, { cascade: true })
  answers: EvalAnswer[];
}