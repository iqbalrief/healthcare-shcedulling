import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateDoctorDto } from './create-doctor.dto';

@InputType()
export class UpdateDoctorDto extends PartialType(CreateDoctorDto) {
  @Field({description: 'Unique identifier of the doctor'})
  id: string;
}
