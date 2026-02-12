import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateCustomerDto } from './create-customer.dto';

@InputType()
export class UpdateCustomerDto extends PartialType(CreateCustomerDto) {
  @Field({description: 'Unique identifier of the customer'})
  id: string;
}
