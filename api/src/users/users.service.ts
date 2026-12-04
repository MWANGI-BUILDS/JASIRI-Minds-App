import { Injectable, NotFoundException } from '@nestjs/common';
import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';

export class UpdateProfileDto {
  @IsOptional() @IsString() @MinLength(2) name?: string;
  @IsOptional() @IsIn(['KE', 'ZA']) country?: string;
}

const publicFields = { id: true, email: true, name: true, role: true, country: true, createdAt: true };

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id }, select: publicFields });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  update(id: number, dto: UpdateProfileDto) {
    return this.prisma.user.update({ where: { id }, data: dto, select: publicFields });
  }
}
