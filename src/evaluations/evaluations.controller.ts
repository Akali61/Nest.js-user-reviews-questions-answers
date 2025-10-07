import { Controller, Post, Body, Param, Get, Patch, Delete } from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { CreateEvalFormDto } from './dto/create-eval-form.dto/create-eval-form.dto';
import { AddAnswerDto } from './dto/add-answer.dto/add-answer.dto';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly service: EvaluationsService) {}

  @Post()
  createForm(@Body() body: CreateEvalFormDto) {
    return this.service.createForm(body.subjectUserId, body.evaluatorUserId);
  }

  @Post(':formId/answers')
  addAnswers(@Param('formId') formId: string, @Body() body: AddAnswerDto) {
    return this.service.addAnswers(formId, body.items);
  }

  @Patch(':formId/submit')
  submitForm(@Param('formId') formId: string) {
    return this.service.submitForm(formId);
  }

  @Get(':id')
  getForm(@Param('id') id: string) {
    return this.service.getForm(id);
  }

  @Delete(':formId/answers')
  deleteAnswers(@Param('formId') formId: string, @Body() body: { ids: number[] }) {
    return this.service.deleteAnswers(formId, body.ids);
  }
}
