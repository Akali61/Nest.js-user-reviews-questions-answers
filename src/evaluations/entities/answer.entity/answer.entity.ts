import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Evaluation } from 'src/evaluations/entities/evaluation.entity';
import { Question } from 'src/questions/entities/question.entity';

@Entity()
export class Answer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'float' })
  score: number;

  @ManyToOne(() => Evaluation, (evaluation) => evaluation.answers, { onDelete: 'CASCADE' })
  evaluation: Evaluation;

  @ManyToOne(() => Question, (question) => question.answers, { eager: true })
  question: Question;
}
