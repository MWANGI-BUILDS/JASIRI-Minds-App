import { IsIn, IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateExerciseDto {
  @IsString() @MinLength(2) title: string;
  @IsString() @MinLength(5) description: string;
  @IsString() category: string;
  @IsInt() @Min(1) @Max(60) durationMin: number;
  @IsInt() @Min(1) @Max(20) inhale: number;
  @IsOptional() @IsInt() @Min(0) @Max(20) hold?: number;
  @IsInt() @Min(1) @Max(20) exhale: number;
  @IsOptional() @IsInt() @Min(0) @Max(20) holdOut?: number;
  @IsOptional() @IsIn(['teal', 'sky', 'sand', 'sage']) theme?: string;
}
