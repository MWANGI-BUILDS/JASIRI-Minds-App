import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ArrayMinSize, IsArray, IsInt, IsString, MinLength } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';

export class CreatePlanDto {
  @IsString() @MinLength(2) name: string;
  @IsArray() @ArrayMinSize(1) @IsInt({ each: true }) exerciseIds: number[];
}

const planInclude = { exercises: { orderBy: { position: 'asc' as const }, include: { exercise: true } } };

@Injectable()
export class PlansService {
  constructor(private prisma: PrismaService) {}

  list(userId: number) {
    return this.prisma.plan.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, include: planInclude });
  }

  async create(userId: number, dto: CreatePlanDto) {
    const ids = [...new Set(dto.exerciseIds)];
    const found = await this.prisma.exercise.findMany({ where: { id: { in: ids } }, select: { id: true } });
    if (found.length !== ids.length) throw new BadRequestException('One or more exercises do not exist');
    return this.prisma.plan.create({
      data: {
        name: dto.name,
        userId,
        exercises: { create: ids.map((exerciseId, position) => ({ exerciseId, position })) },
      },
      include: planInclude,
    });
  }

  async remove(userId: number, id: number) {
    const plan = await this.prisma.plan.findUnique({ where: { id } });
    if (!plan) throw new NotFoundException('Plan not found');
    if (plan.userId !== userId) throw new ForbiddenException('You can only delete your own plans');
    await this.prisma.plan.delete({ where: { id } });
    return { deleted: true };
  }
}
