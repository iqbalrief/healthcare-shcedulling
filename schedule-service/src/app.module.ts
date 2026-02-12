import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerModule } from './customer/customer.module';
import { DoctorModule } from './doctor/doctor.module';
import { ScheduleModule } from './schedule/schedule.module';
import { PrismaModule } from './prisma/prisma.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/jwt.guard';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { NotificationService } from './notification/notification.service';


@Module({
  imports: [ GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,           // ✅ wajib
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
        csrfPrevention: false
    }),  CustomerModule, DoctorModule, ScheduleModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService,
     {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
     NotificationService,
  ],
})
export class AppModule {}
