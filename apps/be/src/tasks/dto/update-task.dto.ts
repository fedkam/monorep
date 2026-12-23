import { IsBoolean, IsNotEmpty, IsString, Length, ValidateIf } from 'class-validator';
import { AtLeastOneOf } from './at-least-one-of.validator.js';
import { Trim } from './trim.transform.js';

export class UpdateTaskDto {
  // Not @IsOptional(): it skips the rules for null as well as undefined,
  // so {"title": null} would get through.
  @Trim()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  title?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isDone?: boolean;

  // Rejects an empty body ({}) with 400.
  @AtLeastOneOf(['title', 'isDone'], 'Nothing to update')
  readonly atLeastOneField?: never;
}
