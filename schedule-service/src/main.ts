import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // await app.listen(process.env.PORT ?? 3000);
    await app.listen(process.env.SCHEDULE_PORT ?? 3002, '0.0.0.0'); 
   console.log(`🚀 Server running on http://localhost:${process.env.SCHEDULE_PORT ?? 3002}`);
}
bootstrap();
