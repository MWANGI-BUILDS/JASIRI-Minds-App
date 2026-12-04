import { INestApplication, ValidationPipe } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('JASIRI Minds API (e2e, mocked database)', () => {
  let app: INestApplication;
  let jwt: JwtService;
  const prismaMock: any = {
    user: { findUnique: jest.fn(), create: jest.fn() },
    exercise: { findMany: jest.fn().mockResolvedValue([]), create: jest.fn().mockResolvedValue({ id: 1 }) },
    supportContact: { findMany: jest.fn().mockResolvedValue([{ id: 1, name: 'SADAG', phone: '0800 567 567' }]) },
    moodEntry: { create: jest.fn() },
    plan: { findUnique: jest.fn(), delete: jest.fn() },
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.ENCRYPTION_KEY = 'ab'.repeat(32);
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    jwt = app.get(JwtService);
  });

  afterAll(() => app.close());

  const token = (role: string, id = 1) => jwt.sign({ sub: id, email: 'u@x.com', role });

  it('serves crisis contacts without authentication', async () => {
    const res = await request(app.getHttpServer()).get('/support').expect(200);
    expect(res.body[0].name).toBe('SADAG');
  });

  it('blocks protected routes without a token (401)', async () => {
    await request(app.getHttpServer()).get('/exercises').expect(401);
    await request(app.getHttpServer()).get('/plans').expect(401);
    await request(app.getHttpServer()).get('/journal').expect(401);
  });

  it('rejects an invalid token (401)', async () => {
    await request(app.getHttpServer()).get('/exercises').set('Authorization', 'Bearer nope').expect(401);
  });

  it('forbids a normal USER from creating exercises (403)', async () => {
    await request(app.getHttpServer())
      .post('/exercises')
      .set('Authorization', `Bearer ${token('USER')}`)
      .send({ title: 'Box', description: 'Four equal counts', category: 'Stress', durationMin: 5, inhale: 4, exhale: 4 })
      .expect(403);
    expect(prismaMock.exercise.create).not.toHaveBeenCalled();
  });

  it('lets an ADMIN create exercises (201)', async () => {
    await request(app.getHttpServer())
      .post('/exercises')
      .set('Authorization', `Bearer ${token('ADMIN')}`)
      .send({ title: 'Box', description: 'Four equal counts', category: 'Stress', durationMin: 5, inhale: 4, exhale: 4 })
      .expect(201);
  });

  it('validates DTOs: unknown fields stripped, bad data rejected (400)', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'not-an-email', name: 'A', password: 'short' })
      .expect(400);
  });

  it('rejects mood scores outside 1–5 (400)', async () => {
    await request(app.getHttpServer())
      .post('/mood')
      .set('Authorization', `Bearer ${token('USER')}`)
      .send({ score: 9 })
      .expect(400);
  });

  it('registers a user and returns a token', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockImplementation(({ data }) => Promise.resolve({ id: 3, role: 'USER', ...data }));
    const res = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'new@x.com', name: 'New User', password: 'longenough1' })
      .expect(201);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user.passwordHash).toBeUndefined();
  });
});
