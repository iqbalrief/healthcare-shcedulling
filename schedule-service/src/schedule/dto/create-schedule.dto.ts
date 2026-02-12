import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateScheduleDto {
  @Field({ description: 'Unique identifier of the doctor' })
  doctorId: string;

  @Field({ description: 'Unique identifier of the customer' })
  customerId: string;

  @Field({ description: 'Date and time when the schedule is set' })
  scheduledAt: Date;
  
  @Field({ description: 'Objective or purpose of the schedule' })
  objective: string;

 
}
