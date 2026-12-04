import { NotFoundException } from '@nestjs/common';
import { ExercisesService } from './exercises.service';

describe('ExercisesService', () => {
  const prisma: any = {
    exercise: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn() },
    favourite: { upsert: jest.fn(), deleteMany: jest.fn() },
  };
  const service = new ExercisesService(prisma);
  beforeEach(() => jest.clearAllMocks());

  it('flags exercises the current user has bookmarked', async () => {
    prisma.exercise.findMany.mockResolvedValue([
      { id: 1, title: 'A', favourites: [{ userId: 5 }] },
      { id: 2, title: 'B', favourites: [] },
    ]);
    const res = await service.list(5, {});
    expect(res.map((r: any) => r.favourite)).toEqual([true, false]);
    expect((res[0] as any).favourites).toBeUndefined();
  });

  it('applies case-insensitive title search and category filter', async () => {
    prisma.exercise.findMany.mockResolvedValue([]);
    await service.list(1, { q: 'box', category: 'Stress' });
    const where = prisma.exercise.findMany.mock.calls[0][0].where;
    expect(where).toEqual({ category: 'Stress', title: { contains: 'box', mode: 'insensitive' } });
  });

  it('refuses to bookmark an exercise that does not exist', async () => {
    prisma.exercise.findUnique.mockResolvedValue(null);
    await expect(service.addFavourite(1, 99)).rejects.toBeInstanceOf(NotFoundException);
    expect(prisma.favourite.upsert).not.toHaveBeenCalled();
  });

  it('bookmarking twice is safe (upsert)', async () => {
    prisma.exercise.findUnique.mockResolvedValue({ id: 3 });
    await service.addFavourite(1, 3);
    await service.addFavourite(1, 3);
    expect(prisma.favourite.upsert).toHaveBeenCalledTimes(2);
  });
});
