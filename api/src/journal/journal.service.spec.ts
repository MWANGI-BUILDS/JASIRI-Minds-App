import { ForbiddenException } from '@nestjs/common';
import { decrypt, encrypt } from './crypto.util';
import { JournalService } from './journal.service';

beforeAll(() => {
  process.env.ENCRYPTION_KEY = 'ab'.repeat(32);
});

describe('journal encryption', () => {
  it('round-trips text', () => expect(decrypt(encrypt('I felt calmer today'))).toBe('I felt calmer today'));
  it('produces different ciphertext each time (random IV)', () => expect(encrypt('same')).not.toBe(encrypt('same')));
  it('does not contain the plain text', () => expect(encrypt('very private thought')).not.toContain('private'));
  it('detects tampering', () => {
    const [iv, tag, data] = encrypt('secret').split('.');
    const flipped = Buffer.from(data, 'base64');
    flipped[0] ^= 1;
    expect(() => decrypt([iv, tag, flipped.toString('base64')].join('.'))).toThrow();
  });
  it('requires a valid key', () => {
    const old = process.env.ENCRYPTION_KEY;
    process.env.ENCRYPTION_KEY = 'short';
    expect(() => encrypt('x')).toThrow(/ENCRYPTION_KEY/);
    process.env.ENCRYPTION_KEY = old;
  });
});

describe('JournalService', () => {
  const prisma: any = { journalEntry: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), delete: jest.fn() } };
  const service = new JournalService(prisma);

  it('stores only ciphertext in the database', async () => {
    prisma.journalEntry.create.mockImplementation(({ data }) => Promise.resolve({ id: 1, createdAt: new Date(), ...data }));
    await service.create(1, { title: 'Day 1', content: 'plain words' });
    const stored = prisma.journalEntry.create.mock.calls[0][0].data.contentEnc;
    expect(stored).not.toContain('plain words');
  });

  it('only lists the requesting user’s entries, decrypted', async () => {
    prisma.journalEntry.findMany.mockResolvedValue([{ id: 1, title: 'T', contentEnc: encrypt('hello'), createdAt: new Date() }]);
    const res = await service.list(4);
    expect(prisma.journalEntry.findMany.mock.calls[0][0].where).toEqual({ userId: 4 });
    expect(res[0].content).toBe('hello');
  });

  it('forbids deleting someone else’s entry', async () => {
    prisma.journalEntry.findUnique.mockResolvedValue({ id: 1, userId: 2 });
    await expect(service.remove(1, 1)).rejects.toBeInstanceOf(ForbiddenException);
  });
});
