import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Answer } from 'src/evaluations/entities/answer.entity/answer.entity';

@Entity()
export class Evaluation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subjectUserId: number;

  @Column()
  evaluatorUserId: number;

  
  @OneToMany(() => Answer, (answer) => answer.evaluation, { cascade: true })
  answers: Answer[];
}