import { NestFactory } from '@nestjs/core';
import { BooksAppModule } from './books-app.module';
import { MicroserviceOptions, Transport } from "@nestjs/microservices"

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(BooksAppModule, {
    transport: Transport.TCP,
    options: {
      port: 3002
    }
  })
  app.listen().then(() => {
    console.log("Books microservice is running");
  })
}
bootstrap();
