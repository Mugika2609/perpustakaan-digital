// LoansService: logika peminjaman, memakai BooksService dan MembersService lewat DI
import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { BooksService } from '../books/books.service';
import { MembersService } from '../members/members.service';

export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);
  private loans: Loan[] = [];

  // Dependency Injection: instance service disediakan oleh NestJS
  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  findAll(): Loan[] {
    return this.loans;
  }

  findActiveByMember(memberId: number): Loan[] {
    this.membersService.findOne(memberId);
    return this.loans.filter((l) => l.memberId === memberId && l.returnDate === null);
  }

  create(bookId: number, memberId: number): Loan {
    if (!Number.isInteger(bookId) || !Number.isInteger(memberId)) {
      throw new BadRequestException('bookId dan memberId wajib berupa angka');
    }
    // Validasi: member harus ada dan maksimal 3 pinjaman aktif
    if (this.findActiveByMember(memberId).length >= 3) {
      throw new BadRequestException('Anggota sudah meminjam 3 buku');
    }
    // Validasi: buku harus ada dan stok > 0
    this.booksService.decreaseStock(bookId);

    const loan: Loan = {
      id: this.loans.length + 1,
      bookId,
      memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };
    this.loans.push(loan);
    this.logger.log(`Anggota ${memberId} meminjam buku ${bookId}`);
    return loan;
  }

  returnLoan(id: number): Loan {
    const loan = this.loans.find((l) => l.id === id);
    if (!loan) {
      throw new NotFoundException(`Peminjaman dengan id ${id} tidak ditemukan`);
    }
    if (loan.returnDate !== null) {
      throw new BadRequestException('Buku sudah dikembalikan');
    }
    loan.returnDate = new Date().toISOString();
    this.booksService.increaseStock(loan.bookId);
    this.logger.log(`Peminjaman ${id} dikembalikan`);
    return loan;
  }
}
