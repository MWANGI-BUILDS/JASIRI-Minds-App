import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SupportModule } from './support/support.module';
import { ExercisesModule } from './exercises/exercises.module';
import { PlansModule } from './plans/plans.module';
import { MoodModule } from './mood/mood.module';
import { JournalModule } from './journal/journal.module';
import { EventsModule } from './events/events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    SupportModule,
    ExercisesModule,
    PlansModule,
    MoodModule,
    JournalModule,
    EventsModule,
  ],
})
export class AppModule {}
