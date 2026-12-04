import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const prisma: any = { user: { findUnique: jest.fn(), create: jest.fn() } };
  const jwt: any = { sign: jest.fn().mockReturnValue('signed-token') };
  const service = new AuthService(prisma, jwt);

  beforeEach(() => jest.clearAllMocks());

  it('rejects registration with an email that already exists', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 1 });
    await expect(
      service.register({ email: 'a@b.com', name: 'Ann', password: 'password123' }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.user.create).not.toHaveBeenCalled();
  });

  it('hashes the password and never stores it in plain text', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockImplementation(({ data }) => Promise.resolve({ id: 2, role: 'USER', ...data }));
    const res = await service.register({ email: 'A@B.com', name: 'Ann', password: 'password123' });
    const saved = prisma.user.create.mock.calls[0][0].data;
    expect(saved.email).toBe('a@b.com');
    expect(saved.passwordHash).not.toBe('password123');
    expect(await bcrypt.compare('password123', saved.passwordHash)).toBe(true);
    expect(res.accessToken).toBe('signed-token');
    expect((res.user as any).passwordHash).toBeUndefined();
  });

  it('rejects login with a wrong password', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 1, passwordHash: await bcrypt.hash('right-pass', 4) });
    await expect(service.login({ email: 'a@b.com', password: 'wrong' })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects login for an unknown user', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.login({ email: 'x@y.com', password: 'whatever1' })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('issues a token containing the role on successful login', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 7, email: 'a@b.com', name: 'Ann', role: 'ADMIN', country: 'KE', passwordHash: await bcrypt.hash('right-pass', 4),
    });
    await service.login({ email: 'a@b.com', password: 'right-pass' });
    expect(jwt.sign).toHaveBeenCalledWith({ sub: 7, email: 'a@b.com', role: 'ADMIN' });
  });
});
