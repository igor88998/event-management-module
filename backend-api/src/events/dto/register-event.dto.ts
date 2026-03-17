import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class RegisterEventDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;
}

