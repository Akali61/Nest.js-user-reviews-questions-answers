import { IsArray, IsInt, IsNumber, Min, Max, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

class AnswerItem {
  @IsInt() @Min(1)
  questionId: number;

  @IsNumber() @Min(0) @Max(5)
  score: number;

  @IsOptional()
  comment?: string;
}

export class AddAnswerDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AnswerItem)
  items: AnswerItem[];
}
