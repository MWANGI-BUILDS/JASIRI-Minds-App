import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminHash = await bcrypt.hash('Admin123!', 10);
  const userHash = await bcrypt.hash('Password123!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@jasiri.app' },
    update: {},
    create: { email: 'admin@jasiri.app', name: 'JASIRI Admin', passwordHash: adminHash, role: 'ADMIN' },
  });
  await prisma.user.upsert({
    where: { email: 'demo@jasiri.app' },
    update: {},
    create: { email: 'demo@jasiri.app', name: 'Demo Learner', passwordHash: userHash, country: 'KE' },
  });

  if ((await prisma.exercise.count()) === 0) {
    await prisma.exercise.createMany({
      data: [
        { title: 'Equal Breathing', category: 'Stress', description: 'Match your inhale and exhale to settle a racing mind.', durationMin: 10, inhale: 4, hold: 0, exhale: 4, theme: 'sand' },
        { title: '4-7-8 Breathing', category: 'Sleep', description: 'A slow pattern that helps your body wind down before sleep.', durationMin: 8, inhale: 4, hold: 7, exhale: 8, theme: 'sky' },
        { title: 'Ocean Breathing', category: 'Stress', description: 'Long, wave-like breaths with a soft sound at the back of the throat.', durationMin: 10, inhale: 5, hold: 0, exhale: 7, theme: 'teal' },
        { title: 'Deep Breathing', category: 'Focus', description: 'Slow belly breaths to reset before study or work.', durationMin: 20, inhale: 8, hold: 0, exhale: 8, theme: 'sage' },
        { title: 'Box Breathing', category: 'Focus', description: 'Four equal counts, in, hold, out, hold. Used to stay steady under pressure.', durationMin: 5, inhale: 4, hold: 4, exhale: 4, holdOut: 4, theme: 'sky' },
        { title: 'Evening Unwind', category: 'Sleep', description: 'Gentle breathing with a longer exhale to close your day.', durationMin: 12, inhale: 4, hold: 2, exhale: 6, theme: 'sand' },
      ],
    });
  }

  if ((await prisma.supportContact.count()) === 0) {
    // Numbers checked against each organisation's official website on 06/12/2026. Re-check before any public launch.
    await prisma.supportContact.createMany({
      data: [
        { country: 'KE', name: 'Kenya Red Cross Counselling', phone: '1199', description: 'Free toll-free psychosocial support line.', hours: '24/7' },
        { country: 'KE', name: 'Befrienders Kenya', phone: '+254 722 178 177', description: 'Confidential emotional support from trained volunteers.', hours: 'Daily' },
        { country: 'ZA', name: 'SADAG Suicide Crisis Line', phone: '0800 567 567', description: 'South African Depression and Anxiety Group crisis support.', hours: '24/7' },
        { country: 'ZA', name: 'LifeLine South Africa', phone: '0861 322 322', description: 'Telephone counselling and referrals.', hours: '24/7' },
      ],
    });
  }

  if ((await prisma.event.count()) === 0) {
    const day = 24 * 60 * 60 * 1000;
    await prisma.event.createMany({
      data: [
        { title: 'Campus Breathing Circle', description: 'A guided group session. No experience needed.', location: 'Student Centre, Room 2', startsAt: new Date(Date.now() + 3 * day), capacity: 20 },
        { title: 'Stress Less Before Exams', description: 'Practical tools for managing exam pressure.', location: 'Online (Google Meet)', startsAt: new Date(Date.now() + 7 * day), capacity: 50 },
        { title: 'Open Mic: Talk About It', description: 'A safe, moderated space to share and listen.', location: 'Library Lounge', startsAt: new Date(Date.now() + 10 * day), capacity: 15 },
      ],
    });
  }
}

main().finally(() => prisma.$disconnect());
