import { Module } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { ScheduleResolver } from './schedule.resolver';

import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationService } from 'src/notification/notification.service';

@Module({
  providers: [ScheduleResolver, ScheduleService, PrismaService, NotificationService],
  exports: [ScheduleService],
})
export class ScheduleModule {}
