import { Injectable } from '@nestjs/common';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';
import { average, calculateStreak, trend } from './mood.utils';

export class CreateMoodDto {
  @IsInt() @Min(1) @Max(5) score: number;
  @IsOptional() @IsString() @MaxLength(280) note?: string;
}

const DAY = 24 * 60 * 60 * 1000;

@Injectable()
export class MoodService {
  constructor(private prisma: PrismaService) {}

  create(userId: number, dto: CreateMoodDto) {
    return this.prisma.moodEntry.create({ data: { userId, score: dto.score, note: dto.note } });
  }

  list(userId: number, days = 14) {
    return this.prisma.moodEntry.findMany({
      where: { userId, createdAt: { gte: new Date(Date.now() - days * DAY) } },
      orderBy: { createdAt: 'desc' },
    });
  }

  /** Advanced feature: weekly mood insights (streak, averages, trend). */
  async insights(userId: number, now: Date = new Date()) {
    const entries = await this.prisma.moodEntry.findMany({
      where: { userId, createdAt: { gte: new Date(now.getTime() - 60 * DAY) } },
      orderBy: { createdAt: 'desc' },
    });
    const t = now.getTime();
    const thisWeek = entries.filter((e) => e.createdAt.getTime() > t - 7 * DAY).map((e) => e.score);
    const lastWeek = entries
      .filter((e) => e.createdAt.getTime() <= t - 7 * DAY && e.createdAt.getTime() > t - 14 * DAY)
      .map((e) => e.score);
    const avgThis = average(thisWeek);
    const avgLast = average(lastWeek);
    return {
      streak: calculateStreak(entries.map((e) => e.createdAt), now),
      averageThisWeek: avgThis,
      averageLastWeek: avgLast,
      trend: trend(avgThis, avgLast),
      checkInsThisWeek: thisWeek.length,
    };
  }
}
