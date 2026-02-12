import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateScheduleDto } from './create-schedule.dto';

@InputType()
export class UpdateScheduleDto extends PartialType(CreateScheduleDto) {
  @Field({ description: 'Unique identifier of the schedule' })
  id: string;
}
