import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExerciseDto } from './dto/exercise.dto';

@Injectable()
export class ExercisesService {
  constructor(private prisma: PrismaService) {}

  private toDto(e: any) {
    const { favourites, ...rest } = e;
    return { ...rest, favourite: Array.isArray(favourites) && favourites.length > 0 };
  }

  private favInclude(userId: number) {
    return { favourites: { where: { userId }, select: { userId: true } } };
  }

  async list(userId: number, filters: { category?: string; q?: string }) {
    const where: any = {};
    if (filters.category) where.category = filters.category;
    if (filters.q) where.title = { contains: filters.q, mode: 'insensitive' };
    const items = await this.prisma.exercise.findMany({
      where,
      orderBy: { id: 'asc' },
      include: this.favInclude(userId),
    });
    return items.map((e) => this.toDto(e));
  }

  async recommended(userId: number) {
    const items = await this.prisma.exercise.findMany({
      take: 6,
      orderBy: { id: 'asc' },
      include: this.favInclude(userId),
    });
    return items.map((e) => this.toDto(e));
  }

  async favourites(userId: number) {
    const items = await this.prisma.exercise.findMany({
      where: { favourites: { some: { userId } } },
      include: this.favInclude(userId),
    });
    return items.map((e) => this.toDto(e));
  }

  async get(userId: number, id: number) {
    const e = await this.prisma.exercise.findUnique({ where: { id }, include: this.favInclude(userId) });
    if (!e) throw new NotFoundException('Exercise not found');
    return this.toDto(e);
  }

  create(dto: CreateExerciseDto) {
    return this.prisma.exercise.create({ data: dto });
  }

  async addFavourite(userId: number, exerciseId: number) {
    const e = await this.prisma.exercise.findUnique({ where: { id: exerciseId } });
    if (!e) throw new NotFoundException('Exercise not found');
    await this.prisma.favourite.upsert({
      where: { userId_exerciseId: { userId, exerciseId } },
      create: { userId, exerciseId },
      update: {},
    });
    return { favourite: true };
  }

  async removeFavourite(userId: number, exerciseId: number) {
    await this.prisma.favourite.deleteMany({ where: { userId, exerciseId } });
    return { favourite: false };
  }
}
