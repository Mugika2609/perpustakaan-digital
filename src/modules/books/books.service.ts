// BooksService: data buku (in-memory), validasi, dan pengelolaan stok
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', isbn: '9789793062792', stock: 3 },
    { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', isbn: '9789799731234', stock: 2 },
    { id: 3, title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', isbn: '9789792248616', stock: 0 },
  ];

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  create(data: Omit<Book, 'id'>): Book {
    if (!data.title || !data.author || !data.isbn || !Number.isInteger(data.stock) || data.stock < 0) {
      throw new BadRequestException('title, author, isbn, dan stock (bilangan >= 0) wajib diisi');
    }
    const book: Book = {
      id: this.books.length + 1,
      title: data.title,
      author: data.author,
      isbn: data.isbn,
      stock: data.stock,
    };
    this.books.push(book);
    return book;
  }

  decreaseStock(id: number): void {
    const book = this.findOne(id);
    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }
    book.stock -= 1;
  }

  increaseStock(id: number): void {
    this.findOne(id).stock += 1;
  }
}
