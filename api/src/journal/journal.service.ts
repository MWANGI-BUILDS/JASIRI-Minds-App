import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';
import { decrypt, encrypt } from './crypto.util';

export class CreateJournalDto {
  @IsString() @MinLength(1) @MaxLength(100) title: string;
  @IsString() @MinLength(1) @MaxLength(5000) content: string;
}

@Injectable()
export class JournalService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateJournalDto) {
    const row = await this.prisma.journalEntry.create({
      data: { userId, title: dto.title, contentEnc: encrypt(dto.content) },
    });
    return { id: row.id, title: row.title, content: dto.content, createdAt: row.createdAt };
  }

  // Only ever scoped to the owner: there is deliberately no admin route to read journals.
  async list(userId: number) {
    const rows = await this.prisma.journalEntry.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
    return rows.map((r) => ({ id: r.id, title: r.title, content: decrypt(r.contentEnc), createdAt: r.createdAt }));
  }

  async remove(userId: number, id: number) {
    const row = await this.prisma.journalEntry.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('Entry not found');
    if (row.userId !== userId) throw new ForbiddenException('You can only delete your own entries');
    await this.prisma.journalEntry.delete({ where: { id } });
    return { deleted: true };
  }
}
