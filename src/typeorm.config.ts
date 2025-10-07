import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity';
import { Role } from './roles/entities/role.entity';
import { Question } from './questions/entities/question.entity';
import { Evaluation } from './evaluations/entities/evaluation.entity';
import { Answer } from 'src/evaluations/entities/answer.entity/answer.entity';

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: ':memory:',  
  entities: [User, Role, Question, Evaluation, Answer],
  synchronize: true,     
  logging: false,
});

export default AppDataSource;