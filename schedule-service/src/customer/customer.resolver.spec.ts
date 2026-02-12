import { Test, TestingModule } from '@nestjs/testing';
import { CustomerResolver } from './customer.resolver';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

describe('CustomerResolver', () => {
  let resolver: CustomerResolver;
  let mockService: Partial<CustomerService>;

  beforeEach(async () => {
    // Mock CustomerService
    mockService = {
      create: jest.fn().mockResolvedValue({ id: '1', name: 'Alice', email: 'alice@mail.com' }),
      update: jest.fn().mockResolvedValue({ id: '1', name: 'Alice Updated', email: 'alice@mail.com' }),
      findAll: jest.fn().mockResolvedValue([{ id: '1', name: 'Alice', email: 'alice@mail.com' }]),
      findOne: jest.fn().mockResolvedValue({ id: '1', name: 'Alice', email: 'alice@mail.com' }),
      remove: jest.fn().mockResolvedValue({ id: '1', name: 'Alice', email: 'alice@mail.com' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomerResolver,
        { provide: CustomerService, useValue: mockService },
      ],
    }).compile();

    resolver = module.get<CustomerResolver>(CustomerResolver);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });

  it('should create a customer', async () => {
    const dto: CreateCustomerDto = { name: 'Alice', email: 'alice@mail.com' };
    const result = await resolver.createCustomer(dto);
    expect(result).toEqual({ id: '1', name: 'Alice', email: 'alice@mail.com' });
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('should update a customer', async () => {
    const dto: UpdateCustomerDto = { id: '1', name: 'Alice Updated', email: 'alice@mail.com' };
    const result = await resolver.updateCustomer(dto);
    expect(result).toEqual({ id: '1', name: 'Alice Updated', email: 'alice@mail.com' });
    expect(mockService.update).toHaveBeenCalledWith(dto);
  });

  it('should return all customers', async () => {
    const result = await resolver.customers(0, 10);
    expect(result).toEqual([{ id: '1', name: 'Alice', email: 'alice@mail.com' }]);
    expect(mockService.findAll).toHaveBeenCalledWith(0, 10);
  });

  it('should return a customer by id', async () => {
    const result = await resolver.customer('1');
    expect(result).toEqual({ id: '1', name: 'Alice', email: 'alice@mail.com' });
    expect(mockService.findOne).toHaveBeenCalledWith('1');
  });

  it('should delete a customer', async () => {
    const result = await resolver.deleteCustomer('1');
    expect(result).toEqual({ id: '1', name: 'Alice', email: 'alice@mail.com' });
    expect(mockService.remove).toHaveBeenCalledWith('1');
  });
});
