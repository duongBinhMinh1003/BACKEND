import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import * as express from 'express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // CORS
  app.enableCors()
  // định vị đường dẫn load tài nguyên
  app.use(express.static("."))

  // yarn add @nestjs/swagger swagger-ui-express 
  const config = new DocumentBuilder().setTitle("Swagger node 40").build()
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/swagger", app, document);

  await app.listen(8080);
}
bootstrap();


// yarn start => node index.js
// yarn start:dev => nodemon

// yarn add  @nestjs/config 