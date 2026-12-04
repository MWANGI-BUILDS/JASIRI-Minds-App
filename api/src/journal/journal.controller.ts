import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { CreateJournalDto, JournalService } from './journal.service';

@UseGuards(JwtAuthGuard)
@Controller('journal')
export class JournalController {
  constructor(private journal: JournalService) {}

  @Get() list(@CurrentUser() u: AuthUser) { return this.journal.list(u.id); }
  @Post() create(@CurrentUser() u: AuthUser, @Body() dto: CreateJournalDto) { return this.journal.create(u.id, dto); }
  @Delete(':id') remove(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) {
    return this.journal.remove(u.id, id);
  }
}
