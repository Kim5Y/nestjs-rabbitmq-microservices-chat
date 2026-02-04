import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { EventService } from './events.service';

export interface UserCreatedEvent {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  isDisabled: boolean;
  avaterUrl: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  DOB: Date;
  lastSeen: Date
}

@Controller()
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @EventPattern('user.created')
  handleUsercreated(data: UserCreatedEvent) {
    return this.eventService.createUser(data);
  }
}