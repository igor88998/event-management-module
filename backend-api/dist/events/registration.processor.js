"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RegistrationProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegistrationProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
let RegistrationProcessor = RegistrationProcessor_1 = class RegistrationProcessor extends bullmq_1.WorkerHost {
    logger = new common_1.Logger(RegistrationProcessor_1.name);
    async process(job) {
        this.logger.log(`Processing registration: eventId=${job.data.eventId}, fullName=${job.data.fullName}, email=${job.data.email}, phone=${job.data.phone}`);
        await new Promise((resolve) => setTimeout(resolve, 500));
        this.logger.log(`Registration processed for job ${job.id}`);
    }
};
exports.RegistrationProcessor = RegistrationProcessor;
exports.RegistrationProcessor = RegistrationProcessor = RegistrationProcessor_1 = __decorate([
    (0, bullmq_1.Processor)('registrations')
], RegistrationProcessor);
//# sourceMappingURL=registration.processor.js.map