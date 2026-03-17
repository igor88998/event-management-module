import { WorkerHost } from '@nestjs/bullmq';
export interface RegistrationJobData {
    eventId: string;
    fullName: string;
    email: string;
    phone: string;
}
export declare class RegistrationProcessor extends WorkerHost {
    private readonly logger;
    process(job: any): Promise<void>;
}
