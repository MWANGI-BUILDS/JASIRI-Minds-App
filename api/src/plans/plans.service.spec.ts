import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PlansService } from './plans.service';

describe('PlansService', () => {
  const prisma: any = {
    plan: { findMany: jest.fn(), create: jest.fn(), findUnique: jest.fn(), delete: jest.fn() },
    exercise: { findMany: jest.fn() },
  };
  const service = new PlansService(prisma);
  beforeEach(() => jest.clearAllMocks());

  it('rejects a plan that references unknown exercises', async () => {
    prisma.exercise.findMany.mockResolvedValue([{ id: 1 }]);
    await expect(service.create(1, { name: 'Calm', exerciseIds: [1, 2] })).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.plan.create).not.toHaveBeenCalled();
  });

  it('de-duplicates exercise ids and keeps the chosen order', async () => {
    prisma.exercise.findMany.mockResolvedValue([{ id: 3 }, { id: 1 }]);
    prisma.plan.create.mockResolvedValue({ id: 1 });
    await service.create(9, { name: 'Calm', exerciseIds: [3, 1, 3] });
    const data = prisma.plan.create.mock.calls[0][0].data;
    expect(data.userId).toBe(9);
    expect(data.exercises.create).toEqual([
      { exerciseId: 3, position: 0 },
      { exerciseId: 1, position: 1 },
    ]);
  });

  it("forbids deleting another user's plan", async () => {
    prisma.plan.findUnique.mockResolvedValue({ id: 5, userId: 2 });
    await expect(service.remove(1, 5)).rejects.toBeInstanceOf(ForbiddenException);
    expect(prisma.plan.delete).not.toHaveBeenCalled();
  });

  it('returns 404 when deleting a missing plan', async () => {
    prisma.plan.findUnique.mockResolvedValue(null);
    await expect(service.remove(1, 5)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('lets owners delete their plan', async () => {
    prisma.plan.findUnique.mockResolvedValue({ id: 5, userId: 1 });
    await expect(service.remove(1, 5)).resolves.toEqual({ deleted: true });
  });
});
