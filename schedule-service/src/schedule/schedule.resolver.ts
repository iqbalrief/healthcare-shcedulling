import { Resolver, Query, Mutation, Args, Int, Context } from '@nestjs/graphql';
import { ScheduleService } from './schedule.service';
import { ScheduleModel } from './model/schedule.model';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';

@Resolver(() => ScheduleModel)
export class ScheduleResolver {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Mutation(() => ScheduleModel, { description: 'Create a new schedule for a doctor and customer' })
  createSchedule(
    @Args('createScheduleInput') createScheduleDto: CreateScheduleDto,
  
  ) {
   
    return this.scheduleService.create(createScheduleDto);
  }

@Query(() => [ScheduleModel], {
  description: 'Get all schedules for a specific doctor with pagination support',
})
getAllSchedule(
  @Context() ctx,
  @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
  @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
) {


  return this.scheduleService.findAll(skip, take);
}

@Query(() => ScheduleModel, {
  description: 'Get schedule by ID',
})
getScheduleById(
  @Args('id') id: string,
) {
  return this.scheduleService.findById(id);
}


  @Mutation(() => ScheduleModel, { description: 'Update an existing schedule for a doctor and customer' })
  updateSchedule(
    @Args('updateScheduleDto') updateScheduleDto: UpdateScheduleDto,
  ) {
  
    return this.scheduleService.update(updateScheduleDto);
  }

  @Mutation(() => ScheduleModel, { description: 'Remove a schedule by ID' })
  removeSchedule(
    @Args('id') id: string,

  ) {

    return this.scheduleService.remove(id);
  }
}
