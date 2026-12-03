import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { CreatePlanDto, PlansService } from './plans.service';

@UseGuards(JwtAuthGuard)
@Controller('plans')
export class PlansController {
  constructor(private plans: PlansService) {}

  @Get() list(@CurrentUser() u: AuthUser) { return this.plans.list(u.id); }
  @Post() create(@CurrentUser() u: AuthUser, @Body() dto: CreatePlanDto) { return this.plans.create(u.id, dto); }
  @Delete(':id') remove(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) {
    return this.plans.remove(u.id, id);
  }
}
