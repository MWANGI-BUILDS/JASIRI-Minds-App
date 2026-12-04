import { Controller, Get, Query } from '@nestjs/common';
import { SupportService } from './support.service';

// Public on purpose: people in distress must reach crisis contacts without signing up.
@Controller('support')
export class SupportController {
  constructor(private support: SupportService) {}

  @Get() list(@Query('country') country?: string) { return this.support.list(country); }
}
