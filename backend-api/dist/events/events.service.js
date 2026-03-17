"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const events_data_1 = require("./events.data");
let EventsService = class EventsService {
    registrationsQueue;
    registrations = [];
    constructor(registrationsQueue) {
        this.registrationsQueue = registrationsQueue;
    }
    findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        let filtered = [...events_data_1.EVENTS];
        if (query.search) {
            const search = query.search.toLowerCase();
            filtered = filtered.filter((event) => event.title.toLowerCase().includes(search));
        }
        if (query.dateFrom) {
            const from = new Date(query.dateFrom).getTime();
            filtered = filtered.filter((event) => new Date(event.date).getTime() >= from);
        }
        if (query.dateTo) {
            const to = new Date(query.dateTo).getTime();
            filtered = filtered.filter((event) => new Date(event.date).getTime() <= to);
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
    findOne(id) {
        const event = events_data_1.EVENTS.find((item) => item.id === id);
        if (!event) {
            throw new common_1.NotFoundException('Event not found');
        }
        return event;
    }
    ensureEventExists(id) {
        return this.findOne(id);
    }
    async handleRegistration(id, dto) {
        const event = this.findOne(id);
        const jobData = {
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
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)('registrations')),
    __metadata("design:paramtypes", [Object])
], EventsService);
//# sourceMappingURL=events.service.js.map