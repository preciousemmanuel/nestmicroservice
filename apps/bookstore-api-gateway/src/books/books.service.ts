import { Injectable } from '@nestjs/common';
import { CreateBookDto, UpdateBookDto, BOOK_PATTERNS } from '@app/contracts';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { BOOKS_CLIENT } from './constant';

@Injectable()
export class BooksService {
  constructor(@Inject(BOOKS_CLIENT) private bookClient: ClientProxy) { }


  create(createBookDto: CreateBookDto) {
    return this.bookClient.send(BOOK_PATTERNS.CREATE, createBookDto)
  }

  findAll() {
    return this.bookClient.send(BOOK_PATTERNS.FIND_ALL, {})

  }

  findOne(id: number) {
    return this.bookClient.send("books.findOne", id)
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.bookClient.send("books.update", {})
  }

  remove(id: number) {
    return this.bookClient.send("books.remove", id)
  }
}
