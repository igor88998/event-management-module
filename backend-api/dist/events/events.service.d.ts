import type { Queue } from 'bull';
import { EventEntity } from './events.data';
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
export declare class EventsService {
    private readonly registrationsQueue;
    private readonly registrations;
    constructor(registrationsQueue: Queue<RegistrationJobData>);
    findAll(query: GetEventsQueryDto): PaginatedEvents;
    findOne(id: string): EventEntity;
    ensureEventExists(id: string): EventEntity;
    handleRegistration(id: string, dto: RegisterEventDto): Promise<{
        success: boolean;
        message: string;
        eventId: string;
    }>;
}
