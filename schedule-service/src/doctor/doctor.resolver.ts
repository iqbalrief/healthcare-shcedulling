import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { DoctorService } from './doctor.service';
import { DoctorModel } from './model/doctor.model';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Resolver(() => DoctorModel)
export class DoctorResolver {
  constructor(private readonly doctorService: DoctorService) {}

  @Mutation(() => DoctorModel, {description: 'Create a new doctor'})
  createDoctor(@Args('input') input: CreateDoctorDto) {
    return this.doctorService.create(input);
  }

  @Mutation(() => DoctorModel, {description: 'Update an existing doctor'})
  updateDoctor(@Args('input') input: UpdateDoctorDto) {
    return this.doctorService.update(input);
  }

  @Query(() => [DoctorModel], {description: 'Get all doctors'})
  getAllDoctors(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.doctorService.findAll(skip, take);
  }

  @Query(() => DoctorModel, {description: 'Get a doctor by ID'})
  getByIdDoctors(@Args('id') id: string) {
    return this.doctorService.findOne(id);
  }

  @Mutation(() => DoctorModel)
  deleteDoctors(@Args('id') id: string) {
    return this.doctorService.remove(id);
  }
}
