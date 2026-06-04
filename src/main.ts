import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe , BadRequestException } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) => {
      return new BadRequestException({
        success: false,
        message: 'Validation Failed',
        errors: errors.map((error) => ({
          field: error.property,
          constraints: error.constraints,
        })),
      });
    },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();



