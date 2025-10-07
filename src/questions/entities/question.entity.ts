import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Answer } from 'src/evaluations/entities/answer.entity/answer.entity';

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  @Column({ type: 'int', default: 1 })
  weight: number;

  
  @OneToMany(() => Answer, (answer) => answer.question)
  answers: Answer[];
}