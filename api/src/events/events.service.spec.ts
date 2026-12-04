import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { EventsService } from './events.service';

describe('EventsService.rsvp', () => {
  const tx: any = { eventRsvp: { findUnique: jest.fn(), count: jest.fn(), create: jest.fn() } };
  const prisma: any = { event: { findUnique: jest.fn() }, $transaction: jest.fn((cb) => cb(tx)) };
  const service = new EventsService(prisma);
  const future = new Date(Date.now() + 86_400_000);

  beforeEach(() => {
    jest.clearAllMocks();
    tx.eventRsvp.findUnique.mockResolvedValue(null);
  });

  it('404s for an unknown event', async () => {
    prisma.event.findUnique.mockResolvedValue(null);
    await expect(service.rsvp(1, 9)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects events that already started', async () => {
    prisma.event.findUnique.mockResolvedValue({ id: 1, capacity: 5, startsAt: new Date(Date.now() - 1000) });
    await expect(service.rsvp(1, 1)).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects when the event is full', async () => {
    prisma.event.findUnique.mockResolvedValue({ id: 1, capacity: 2, startsAt: future });
    tx.eventRsvp.count.mockResolvedValue(2);
    await expect(service.rsvp(1, 1)).rejects.toBeInstanceOf(ConflictException);
    expect(tx.eventRsvp.create).not.toHaveBeenCalled();
  });

  it('rejects double registration', async () => {
    prisma.event.findUnique.mockResolvedValue({ id: 1, capacity: 5, startsAt: future });
    tx.eventRsvp.findUnique.mockResolvedValue({ userId: 1, eventId: 1 });
    await expect(service.rsvp(1, 1)).rejects.toBeInstanceOf(ConflictException);
  });

  it('registers the last free spot and reports 0 spots left', async () => {
    prisma.event.findUnique.mockResolvedValue({ id: 1, capacity: 3, startsAt: future });
    tx.eventRsvp.count.mockResolvedValue(2);
    await expect(service.rsvp(1, 1)).resolves.toEqual({ joined: true, spotsLeft: 0 });
  });
});
