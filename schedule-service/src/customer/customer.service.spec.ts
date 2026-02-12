import { Test, TestingModule } from '@nestjs/testing';
import { CustomerService } from './customer.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

// Mock PrismaService
const mockPrismaService = {
  customer: {
    create: jest.fn(),
    update: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    delete: jest.fn(),
  },
};

describe('CustomerService', () => {
  let service: CustomerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomerService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<CustomerService>(CustomerService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a customer', async () => {
      const dto: CreateCustomerDto = { name: 'Alice', email: 'alice@mail.com' };
      mockPrismaService.customer.create.mockResolvedValue({ id: '1', ...dto });

      const result = await service.create(dto);
      expect(result).toEqual({ id: '1', ...dto });
      expect(mockPrismaService.customer.create).toHaveBeenCalledWith({ data: dto });
    });
  });

  describe('update', () => {
    it('should update a customer', async () => {
      const dto: UpdateCustomerDto = { id: '1', name: 'Alice Updated' };
      mockPrismaService.customer.update.mockResolvedValue({ id: '1', name: 'Alice Updated' });

      const result = await service.update(dto);
      expect(result).toEqual({ id: '1', name: 'Alice Updated' });
      expect(mockPrismaService.customer.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: { name: 'Alice Updated' },
      });
    });
  });

  describe('findAll', () => {
    it('should return all customers', async () => {
      const customers = [{ id: '1', name: 'Alice' }];
      mockPrismaService.customer.findMany.mockResolvedValue(customers);

      const result = await service.findAll();
      expect(result).toEqual(customers);
      expect(mockPrismaService.customer.findMany).toHaveBeenCalledWith({ skip: 0, take: 10 });
    });
  });

  describe('findOne', () => {
    it('should return a customer by id', async () => {
      const customer = { id: '1', name: 'Alice' };
      mockPrismaService.customer.findUnique.mockResolvedValue(customer);

      const result = await service.findOne('1');
      expect(result).toEqual(customer);
      expect(mockPrismaService.customer.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });

  describe('remove', () => {
    it('should delete a customer', async () => {
      const customer = { id: '1', name: 'Alice' };
      mockPrismaService.customer.delete.mockResolvedValue(customer);

      const result = await service.remove('1');
      expect(result).toEqual(customer);
      expect(mockPrismaService.customer.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });
});
