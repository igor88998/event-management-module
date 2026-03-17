import { Logger } from '@nestjs/common';
import { Processor, WorkerHost } from '@nestjs/bullmq';

export interface RegistrationJobData {
  eventId: string;
  fullName: string;
  email: string;
  phone: string;
}

@Processor('registrations')
export class RegistrationProcessor extends WorkerHost {
  private readonly logger = new Logger(RegistrationProcessor.name);

  async process(job: any): Promise<void> {
    this.logger.log(
      `Processing registration: eventId=${job.data.eventId}, fullName=${job.data.fullName}, email=${job.data.email}, phone=${job.data.phone}`,
    );

    await new Promise((resolve) => setTimeout(resolve, 500));

    this.logger.log(`Registration processed for job ${job.id}`);
  }
}

