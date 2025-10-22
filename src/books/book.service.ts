import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book) private readonly bookRepo: Repository<Book>
  ) { }
  create(createBookDto: CreateBookDto) {
    return this.bookRepo.save(createBookDto);
  }

  findAll() {
    return this.bookRepo.find()
  }

  async findOne(id: number) {
    const Book = await this.bookRepo.findOneBy({ id })

    if (!Book) {
      throw new NotFoundException("Bunday Book yoq")
    }

    return Book
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    await this.bookRepo.update({ id }, updateBookDto)

    return this.findOne(id)
  }

  async remove(id: number) {
    const deletedBook = await this.bookRepo.delete({ id })
    if (deletedBook.affected == 0) {
      throw new NotFoundException("Bunday Book yoq")
    }

    return id
  }
}
