import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';


@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,           // ✅ wajib
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
        csrfPrevention: false
    }),
    PrismaModule,
    AuthModule,
  ],
})
export class AppModule {}
