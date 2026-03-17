import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import type { Queue } from 'bull';
import { EVENTS, EventEntity } from './events.data';
import { GetEventsQueryDto } from './dto/get-events-query.dto';
import { RegisterEventDto } from './dto/register-event.dto';
import { RegistrationJobData } from './registration.processor';

export interface PaginatedEvents {
  data: EventEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class EventsService {
  private readonly registrations: RegistrationJobData[] = [];

  constructor(
    @InjectQueue('registrations')
    private readonly registrationsQueue: Queue<RegistrationJobData>,
  ) {}
  findAll(query: GetEventsQueryDto): PaginatedEvents {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    let filtered = [...EVENTS];

    if (query.search) {
      const search = query.search.toLowerCase();
      filtered = filtered.filter((event) =>
        event.title.toLowerCase().includes(search),
      );
    }

    if (query.dateFrom) {
      const from = new Date(query.dateFrom).getTime();
      filtered = filtered.filter(
        (event) => new Date(event.date).getTime() >= from,
      );
    }

    if (query.dateTo) {
      const to = new Date(query.dateTo).getTime();
      filtered = filtered.filter(
        (event) => new Date(event.date).getTime() <= to,
      );
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return {
      data,
      total,
      page,
      limit,
      totalPages,
    };
  }

  findOne(id: string): EventEntity {
    const event = EVENTS.find((item) => item.id === id);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  ensureEventExists(id: string): EventEntity {
    return this.findOne(id);
  }

  async handleRegistration(id: string, dto: RegisterEventDto) {
    const event = this.findOne(id);

    const jobData: RegistrationJobData = {
      eventId: event.id,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
    };

    this.registrations.push(jobData);

    await this.registrationsQueue.add('register', jobData, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: true,
      removeOnFail: false,
    });

    return {
      success: true,
      message: 'Registration successful',
      eventId: event.id,
    };
  }
}
