import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctorService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateDoctorDto) {
    return this.prisma.doctor.create({ data: dto });
  }

  update(dto: UpdateDoctorDto) {
    const { id, ...data } = dto;
    return this.prisma.doctor.update({ where: { id }, data });
  }

  findAll(skip = 0, take = 10) {
    return this.prisma.doctor.findMany({ skip, take });
  }

  findOne(id: string) {
    return this.prisma.doctor.findUnique({ where: { id } });
  }

  remove(id: string) {
    return this.prisma.doctor.delete({ where: { id } });
  }
}
