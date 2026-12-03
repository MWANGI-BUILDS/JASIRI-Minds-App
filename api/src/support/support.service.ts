import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SupportService {
  constructor(private prisma: PrismaService) {}

  list(country?: string) {
    return this.prisma.supportContact.findMany({
      where: country ? { country } : undefined,
      orderBy: [{ country: 'asc' }, { id: 'asc' }],
    });
  }
}
