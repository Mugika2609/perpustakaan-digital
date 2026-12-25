// BooksController: endpoint GET /books, GET /books/:id, dan POST /books
import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Book, BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() body: Omit<Book, 'id'>) {
    return this.booksService.create(body);
  }
}
