import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationsService } from './evaluations.service';
import { EvaluationsController } from './evaluations.controller';
import { EvalForm } from '../roles/entities/eval-form.entity';
import { EvalAnswer } from '../roles/entities/eval-answer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvalForm, EvalAnswer])],
  providers: [EvaluationsService],
  controllers: [EvaluationsController],
})
export class EvaluationsModule {}