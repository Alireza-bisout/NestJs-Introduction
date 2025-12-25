import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { LoggerFunction } from './middleware/logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe())
  app.use(LoggerFunction)
  
  await app.listen(process.env.PORT ?? 3000, () => {
    console.log("Server run on port 300")
  });
}
bootstrap();
