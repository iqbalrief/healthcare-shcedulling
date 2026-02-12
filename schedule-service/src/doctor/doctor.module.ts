import { Module } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { DoctorResolver } from './doctor.resolver';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [DoctorResolver, DoctorService, PrismaService],
  exports: [DoctorService],
})
export class DoctorModule {}
