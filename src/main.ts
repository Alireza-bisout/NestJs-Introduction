import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UseGuards, ValidationPipe } from '@nestjs/common';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { LoggerFunction } from './middleware/logger';
import { TransformerInterceptor } from './interceptor/Transformer.interceptor';
import { AuthGuard } from './Guards/auth.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe())
  app.use(LoggerFunction)
  // app.useGlobalGuards(new AuthGuard())
  // app.useGlobalInterceptors(new TransformerInterceptor())

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log("Server run on port 300")
  });
}
bootstrap();
