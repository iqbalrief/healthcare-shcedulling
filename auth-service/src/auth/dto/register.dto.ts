import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

@InputType()
export class RegisterDto {
  @Field({description: 'Full name of the user'})
  @IsNotEmpty()
  name: string;

  @Field({description: 'Email address of the user'})
  @IsEmail()
  email: string;
  

  @Field({description: 'Password of the user'})
  @MinLength(6)
  password: string;
}
