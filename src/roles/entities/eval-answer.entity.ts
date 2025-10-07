import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EvalForm } from './eval-form.entity';
import { Question } from '../entities/question.entity';

@Entity('eval_answers')
export class EvalAnswer {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => EvalForm, (form) => form.answers)
  @JoinColumn({ name: 'form_id' })
  form: EvalForm;

  @ManyToOne(() => Question)
  @JoinColumn({ name: 'question_id' })
  question: Question;

  @Column('numeric', { precision: 5, scale: 2 })
  score: number;

  @Column({ nullable: true })
  comment?: string;
}