import { Injectable } from '@nestjs/common';
import { CreateBookDto, UpdateBookDto, BookDto } from "@app/contracts";





@Injectable()
export class BooksService {
  private books: BookDto[] = [
    {
      id: "1",
      title: "Book 1",
      author: "Author 1",
      price: 10
    },
    {
      id: "2",
      title: "Book 2",
      author: "Author 2",
      price: 20
    },
    {
      id: "3",
      title: "Book 3",
      author: "Author 3",
      price: 30
    }
  ]

  create(createBookDto: CreateBookDto) {
    const newbook: BookDto = {
      id: this.books.length + 1 + "",
      title: createBookDto.title,
      author: createBookDto.author,
      price: createBookDto.price
    }
    this.books.push(newbook)
    return newbook
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    return `This action returns a #${id} book`;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
