// MembersController: endpoint GET /members, GET /members/:id, dan POST /members
import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Member, MembersService } from './members.service';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get()
  findAll() {
    return this.membersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.membersService.findOne(id);
  }

  @Post()
  create(@Body() body: Omit<Member, 'id'>) {
    return this.membersService.create(body);
  }
}
