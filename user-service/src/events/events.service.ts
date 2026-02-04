import { Injectable, Logger } from '@nestjs/common';
import { UserCreatedEvent } from './events.controller';
import { PrismaService } from 'src/Prisma/prisma.service';

@Injectable()
export class EventService {
  private readonly logger = new Logger(EventService.name);
  constructor(private prisma: PrismaService) {}
  async createUser(data: UserCreatedEvent) {
    const userExists = await this.prisma.user.findFirst({
      where: {
        userId: data.id,
      },
    });
    if (userExists) return;

    const createUser = await this.prisma.user.create({
      data: {
        userId: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        lastSeen: data.lastSeen,
        userName: data.username,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        avaterUrl: data.avaterUrl,
        email: data.email,
        DOB: data.DOB,
      },
    });

    return;
  }
}
