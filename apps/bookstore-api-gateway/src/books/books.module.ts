import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { ClientGrpcProxy, ClientProxyFactory, ClientsModule, Transport } from '@nestjs/microservices';
import { ClientConfigModule } from 'src/client-config/client-config.module';
import { ClientConfigService } from 'src/client-config/client-config.service';
import { BOOKS_CLIENT } from './constant';

@Module({
  imports: [
    ClientConfigModule,
    // ClientsModule.register([
    //   {
    //     name: "BOOKS_CLIENT",
    //     transport: Transport.TCP,
    //     options: {
    //       port: 3002
    //     }
    //   }
    // ])
  ],

  controllers: [BooksController],
  providers: [BooksService, {
    provide: BOOKS_CLIENT,
    useFactory: (configService: ClientConfigService) => {
      const clientOptions = configService.getBooksClientConfig();
      return ClientProxyFactory.create(clientOptions);
    },
    inject: [ClientConfigService]
  }],
})
export class BooksModule { }
