import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsDate, IsInt, IsString, Min, MinLength } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';

export class CreateEventDto {
  @IsString() @MinLength(3) title: string;
  @IsString() @MinLength(5) description: string;
  @IsString() location: string;
  @Type(() => Date) @IsDate() startsAt: Date;
  @IsInt() @Min(1) capacity: number;
}

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async listUpcoming(userId: number) {
    const events = await this.prisma.event.findMany({
      where: { startsAt: { gte: new Date() } },
      orderBy: { startsAt: 'asc' },
      include: { rsvps: { select: { userId: true } } },
    });
    return events.map(({ rsvps, ...e }) => ({
      ...e,
      spotsLeft: Math.max(e.capacity - rsvps.length, 0),
      joined: rsvps.some((r) => r.userId === userId),
    }));
  }

  create(dto: CreateEventDto) {
    return this.prisma.event.create({ data: dto });
  }

  async rsvp(userId: number, eventId: number) {
    const event = await this.prisma.event.findUnique({ where: { id: eventId } });
    if (!event) throw new NotFoundException('Event not found');
    if (event.startsAt.getTime() < Date.now()) throw new BadRequestException('This event has already started');
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.eventRsvp.findUnique({ where: { userId_eventId: { userId, eventId } } });
      if (existing) throw new ConflictException('You are already registered for this event');
      const taken = await tx.eventRsvp.count({ where: { eventId } });
      if (taken >= event.capacity) throw new ConflictException('This event is full');
      await tx.eventRsvp.create({ data: { userId, eventId } });
      return { joined: true, spotsLeft: event.capacity - taken - 1 };
    });
  }

  async cancel(userId: number, eventId: number) {
    await this.prisma.eventRsvp.deleteMany({ where: { userId, eventId } });
    return { joined: false };
  }
}
