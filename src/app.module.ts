import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm"
import { ProductModule } from './product/product.module';
import { Product } from './product/entities/product.entity';
import { Book } from './books/entities/book.entity';
import { BookModule } from './books/book.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "javohir9933",
    database: "micro",
    entities: [Product, Book],
    synchronize: true
  }), ProductModule, BookModule],
})
export class AppModule { }
