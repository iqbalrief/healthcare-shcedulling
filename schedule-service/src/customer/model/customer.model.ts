import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CustomerModel {
  @Field(() => ID, { description: 'Unique identifier of the customer' })
  id: string;

  @Field({ description: 'Name of the customer' })
  name: string;

  @Field({ description: 'Email address of the customer' })
  email: string;

  @Field({ description: 'Timestamp when the customer was created' })
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
