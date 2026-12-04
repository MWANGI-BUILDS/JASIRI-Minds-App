import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail() email: string;
  @IsString() @MinLength(2) name: string;
  @IsString() @MinLength(8) password: string;
  @IsOptional() @IsIn(['KE', 'ZA']) country?: string;
}

export class LoginDto {
  @IsEmail() email: string;
  @IsString() password: string;
}
