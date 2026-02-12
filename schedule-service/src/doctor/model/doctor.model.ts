import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class DoctorModel {
  @Field(() => ID)
  id: number;

  @Field()
  name: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
