import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { NotificationService } from '../notification/notification.service';


@Injectable()
export class ScheduleService {
  constructor(private prismaService: PrismaService, private notificationService: NotificationService) {}


async create(dto: CreateScheduleDto) {

  const doctorExists = await this.prismaService.doctor.findUnique({
    where: { id: dto.doctorId },
  });
  if (!doctorExists) throw new Error('Doctor not found');

const customerExists = await this.prismaService.customer.findUnique({
    where: { id: dto.customerId },
  });
  if (!customerExists) throw new Error('Customer not found');

  const conflict = await this.prismaService.schedule.findFirst({
    where: {
      doctorId: dto.doctorId,
      scheduledAt: new Date(dto.scheduledAt),
    },
  });

  if (conflict) {
    throw new Error(
      `Jadwal bentrok: Dokter ${dto.doctorId} sudah memiliki jadwal pada ${dto.scheduledAt}`,
    );
  }


  const schedule = await this.prismaService.schedule.create({
    data: {
      objective: dto.objective,
      doctorId: dto.doctorId,
      customerId: dto.customerId,
      scheduledAt: new Date(dto.scheduledAt),
    },
     include: { customer: true },
  });
   await this.notificationService.sendEmail(
    schedule.customer.email,
    'Jadwal Baru',
    `Halo ${schedule.customer.name},\nJadwal Anda telah dibuat pada ${schedule.scheduledAt} untuk ${schedule.objective}.`
  );
  return schedule;
}


async findAll(skip = 0, take = 10) {
  return this.prismaService.schedule.findMany({
    skip,
    take,
    orderBy: {
      scheduledAt: 'asc',
    },
  });
}

async findById(id: string) {
  return this.prismaService.schedule.findUnique({
    where: { id },
  });
}



 async update(dto: UpdateScheduleDto) {
  // cek apakah schedule ada
  const existing = await this.prismaService.schedule.findUnique({
    where: { id: dto.id },
  });

  if (!existing) {
    throw new Error(`Schedule with id ${dto.id} not found`);
  }

  // cek bentrok jadwal dokter (exclude jadwal ini sendiri)
  const conflict = await this.prismaService.schedule.findFirst({
    where: {
      doctorId: dto.doctorId,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,

      NOT: { id: dto.id },
    },
  });

  if (conflict) {
    throw new Error(
      `Jadwal bentrok: Dokter ${dto.doctorId} sudah memiliki jadwal pada ${dto.scheduledAt}`
    );
  }

  // lakukan update
  return this.prismaService.schedule.update({
    where: { id: dto.id },
    data: {
      objective: dto.objective,
      doctorId: dto.doctorId,
      customerId: dto.customerId,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,
    },
  });
}


  async remove(id: string) {
    const schedule = await this.prismaService.schedule.delete({
      where: { id },
      include: { customer: true },
    });

    await this.notificationService.sendEmail(
    schedule.customer.email,
    'Jadwal Dicancel',
    `Dear Customer Bapak/Ibu, ${schedule.customer.name},\nJadwal Anda pada ${schedule.scheduledAt} telah dihapus.`
  );
    return schedule;
  }
}
