import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('questions')
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  order_no: number;

  @Column()
  text: string;

  @Column('numeric', { precision: 6, scale: 3, default: 1 })
  base_weight: number;
}