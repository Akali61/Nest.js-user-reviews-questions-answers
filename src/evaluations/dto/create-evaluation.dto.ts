import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateEvaluationDto {
  @IsInt()
  @IsNotEmpty()
  subjectUserId: number; 

  @IsInt()
  @IsNotEmpty()
  evaluatorUserId: number; 
}
