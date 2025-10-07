import { IsInt, Min } from 'class-validator';

export class CreateEvalFormDto {
  @IsInt() @Min(1)
  subjectUserId: number;

  @IsInt() @Min(1)
  evaluatorUserId: number;
}
