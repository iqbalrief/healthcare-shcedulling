import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomerService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateCustomerDto) {
    return this.prisma.customer.create({ data: dto });
  }

  update(dto: UpdateCustomerDto) {
    const { id, ...data } = dto;
    return this.prisma.customer.update({ where: { id }, data });
  }

  findAll(skip = 0, take = 10) {
    return this.prisma.customer.findMany({ skip, take });
  }

  findOne(id: string) {
    return this.prisma.customer.findUnique({ where: { id } });
  }

  remove(id: string) {
    return this.prisma.customer.delete({ where: { id } });
  }
}

