// MembersService: data anggota (in-memory) dan validasinya
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: string;
}

@Injectable()
export class MembersService {
  private members: Member[] = [
    { id: 1, name: 'Budi Santoso', email: 'budi@example.com', memberType: 'Mahasiswa' },
    { id: 2, name: 'Siti Aminah', email: 'siti@example.com', memberType: 'Dosen' },
  ];

  findAll(): Member[] {
    return this.members;
  }

  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException(`Anggota dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  create(data: Omit<Member, 'id'>): Member {
    if (!data.name || !data.email || !data.memberType) {
      throw new BadRequestException('name, email, dan memberType wajib diisi');
    }
    const member: Member = {
      id: this.members.length + 1,
      name: data.name,
      email: data.email,
      memberType: data.memberType,
    };
    this.members.push(member);
    return member;
  }
}
