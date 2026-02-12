import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CustomerService } from './customer.service';
import { CustomerModel } from './model/customer.model'
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Resolver(() => CustomerModel)
export class CustomerResolver {
  constructor(private readonly customerService: CustomerService) {}

  @Mutation(() => CustomerModel, {description: 'Create a new customer'})
  createCustomer(@Args('input') input: CreateCustomerDto) {
    return this.customerService.create(input);
  }

  @Mutation(() => CustomerModel, {description: 'Update an existing customer'})
  updateCustomer(@Args('input') input: UpdateCustomerDto) {
    return this.customerService.update(input);
  }

  @Query(() => [CustomerModel], {description: 'Get all customers'})

  getAllCustomers(
    @Args('skip', { type: () => Int, defaultValue: 0 }) skip: number,
    @Args('take', { type: () => Int, defaultValue: 10 }) take: number,
  ) {
    return this.customerService.findAll(skip, take);
  }

  @Query(() => CustomerModel)
  getByCustomerId(@Args('id') id: string) {
    return this.customerService.findOne(id);
  }

  @Mutation(() => CustomerModel, {description: 'Delete a customer'})
  deleteCustomer(@Args('id') id: string) {
    return this.customerService.remove(id);
  }
}
