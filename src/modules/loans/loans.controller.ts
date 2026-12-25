// LoansController: endpoint peminjaman, pengembalian, dan pinjaman aktif per member
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { LoansService } from './loans.service';

@Controller()
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('loans')
  findAll() {
    return this.loansService.findAll();
  }

  @Post('loans')
  create(@Body() body: { bookId: number; memberId: number }) {
    return this.loansService.create(body.bookId, body.memberId);
  }

  @Patch('loans/:id/return')
  returnLoan(@Param('id', ParseIntPipe) id: number) {
    return this.loansService.returnLoan(id);
  }

  @Get('members/:id/loans')
  findActiveByMember(@Param('id', ParseIntPipe) id: number) {
    return this.loansService.findActiveByMember(id);
  }
}
