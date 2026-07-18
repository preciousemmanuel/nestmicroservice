import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { BooksService } from './books.service';
import { CreateBookDto, UpdateBookDto, BookDto } from "@app/contracts";

@Controller()
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @MessagePattern('createBook')
  create(@Payload() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @MessagePattern('findAllBooks')
  findAll() {
    return this.booksService.findAll();
  }

  @MessagePattern('findOneBook')
  findOne(@Payload() id: number) {
    return this.booksService.findOne(id);
  }

  @MessagePattern('updateBook')
  update(@Payload() updateBookDto: UpdateBookDto) {
    return this.booksService.update(updateBookDto.id, updateBookDto);
  }

  @MessagePattern('removeBook')
  remove(@Payload() id: number) {
    return this.booksService.remove(id);
  }
}
