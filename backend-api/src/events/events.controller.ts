import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { GetEventsQueryDto } from './dto/get-events-query.dto';
import { RegisterEventDto } from './dto/register-event.dto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(@Query() query: GetEventsQueryDto) {
    return this.eventsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Post(':id/register')
  register(@Param('id') id: string, @Body() body: RegisterEventDto) {
    return this.eventsService.handleRegistration(id, body);
  }
}
