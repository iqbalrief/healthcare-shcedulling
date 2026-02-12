import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateDoctorDto {
  @Field({description: 'Name of the doctor'})
  name: string;
}
