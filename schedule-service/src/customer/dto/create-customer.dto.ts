import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateCustomerDto {
  @Field({description: 'Name of the customer'})
  name: string;

  @Field({description: 'Email address of the customer'})
  email: string;
}
