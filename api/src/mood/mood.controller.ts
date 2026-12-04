import { Body, Controller, Get, Post, Query, UseGuards, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { CreateMoodDto, MoodService } from './mood.service';

@UseGuards(JwtAuthGuard)
@Controller('mood')
export class MoodController {
  constructor(private mood: MoodService) {}

  @Post() create(@CurrentUser() u: AuthUser, @Body() dto: CreateMoodDto) { return this.mood.create(u.id, dto); }
  @Get('insights') insights(@CurrentUser() u: AuthUser) { return this.mood.insights(u.id); }
  @Get() list(@CurrentUser() u: AuthUser, @Query('days', new DefaultValuePipe(14), ParseIntPipe) days: number) {
    return this.mood.list(u.id, days);
  }
}
