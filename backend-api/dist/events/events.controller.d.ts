import { EventsService } from './events.service';
import { GetEventsQueryDto } from './dto/get-events-query.dto';
import { RegisterEventDto } from './dto/register-event.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    findAll(query: GetEventsQueryDto): import("./events.service").PaginatedEvents;
    findOne(id: string): import("./events.data").EventEntity;
    register(id: string, body: RegisterEventDto): Promise<{
        success: boolean;
        message: string;
        eventId: string;
    }>;
}
