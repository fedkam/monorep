import { IsBoolean, IsString, Length, ValidateIf } from 'class-validator';
import { Trim } from './trim.transform.js';

export class CreateTaskDto {
  @Trim()
  @IsString()
  @Length(1, 200)
  title: string;

  // Not @IsOptional(): it skips the rules for null as well as undefined.
  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isDone?: boolean;
}
