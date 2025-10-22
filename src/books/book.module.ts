import { Module } from '@nestjs/common';
import { BookService } from './book.service';
import { BookController } from './book.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { ClientsModule, Transport } from "@nestjs/microservices"

@Module({
  imports: [
    TypeOrmModule.forFeature([Book]),
    ClientsModule.register([
      {
        name: 'BOOK_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqps://qnfmuypb:le6aH5xsnSW2_P1RMGPj9WLAi9NlQtLT@cow.rmq2.cloudamqp.com/qnfmuypb'],
          queue: 'books_queue',
          queueOptions: {
            durable: false
          },
        },
      },
    ]),
  ],
  controllers: [BookController],
  providers: [BookService],
})
export class BookModule { }
