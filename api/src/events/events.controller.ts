import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { CreateEventDto, EventsService } from './events.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('events')
export class EventsController {
  constructor(private events: EventsService) {}

  @Get() list(@CurrentUser() u: AuthUser) { return this.events.listUpcoming(u.id); }
  @Roles('ADMIN') @Post() create(@Body() dto: CreateEventDto) { return this.events.create(dto); }
  @Post(':id/rsvp') rsvp(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.events.rsvp(u.id, id); }
  @Delete(':id/rsvp') cancel(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.events.cancel(u.id, id); }
}
