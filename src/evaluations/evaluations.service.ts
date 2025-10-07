import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { EvalForm, EvalStatus } from '../roles/entities/eval-form.entity';
import { EvalAnswer } from '../roles/entities/eval-answer.entity';

@Injectable()
export class EvaluationsService {
  constructor(
    @InjectRepository(EvalForm) private formsRepo: Repository<EvalForm>,
    @InjectRepository(EvalAnswer) private answersRepo: Repository<EvalAnswer>,
  ) {}

  async createForm(subjectUserId: number, evaluatorUserId: number) {
    const form = this.formsRepo.create({
      subject_user_id: subjectUserId,
      evaluator_user_id: evaluatorUserId,
      status: EvalStatus.DRAFT,
    });
    return this.formsRepo.save(form);
  }

  async addAnswers(formId: string, items: { questionId: number; score: number; comment?: string }[]) {
    const form = await this.formsRepo.findOne({ where: { id: formId } });
    if (!form) throw new NotFoundException('Form not found');

    
    const entities = items.map((it) =>
      this.answersRepo.create({
        form,
        question: { id: it.questionId } as any, 
        score: it.score,
        comment: it.comment,
      }),
    );
    await this.answersRepo.save(entities);
    return this.formsRepo.findOne({ where: { id: formId }, relations: ['answers'] });
  }

  async submitForm(formId: string) {
    const form = await this.formsRepo.findOne({ where: { id: formId } });
    if (!form) throw new NotFoundException('Form not found');
    form.status = EvalStatus.SUBMITTED;
    return this.formsRepo.save(form);
  }

  getForm(id: string) {
    return this.formsRepo.findOne({ where: { id }, relations: ['answers'] });
  }

  async deleteAnswers(formId: string, answerIds: number[]) {
    await this.answersRepo.delete({ id: In(answerIds) });
    return this.getForm(formId);
  }
}
