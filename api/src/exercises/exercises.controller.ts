import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { ExercisesService } from './exercises.service';
import { CreateExerciseDto } from './dto/exercise.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('exercises')
export class ExercisesController {
  constructor(private exercises: ExercisesService) {}

  @Get() list(@CurrentUser() u: AuthUser, @Query('category') category?: string, @Query('q') q?: string) {
    return this.exercises.list(u.id, { category, q });
  }
  @Get('recommended') recommended(@CurrentUser() u: AuthUser) { return this.exercises.recommended(u.id); }
  @Get('favourites/mine') mine(@CurrentUser() u: AuthUser) { return this.exercises.favourites(u.id); }
  @Get(':id') one(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.exercises.get(u.id, id); }

  @Roles('ADMIN') @Post() create(@Body() dto: CreateExerciseDto) { return this.exercises.create(dto); }

  @Post(':id/favourite') fav(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) {
    return this.exercises.addFavourite(u.id, id);
  }
  @Delete(':id/favourite') unfav(@CurrentUser() u: AuthUser, @Param('id', ParseIntPipe) id: number) {
    return this.exercises.removeFavourite(u.id, id);
  }
}
