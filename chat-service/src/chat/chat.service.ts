import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../Prisma/prisma.service';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(private readonly prisma: PrismaService) {}

  async createConversation(userIds: number[]) {
    return this.prisma.conversation.create({
      data: {
        users: {
          create: userIds.map((id) => ({ userId: id })),
        },
      },
      include: { users: true },
    });
  }

  async sendMessage(conversationId: number, senderId: number, content: string) {
    const message = await this.prisma.message.create({
      data: {
        conversationId,
        senderId,
        content,
      },
    });
    return message;
  }

  async getMessages(conversationId: number) {
    return this.prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async getUserConversations(userId: number) {
    return this.prisma.conversation.findMany({
      where: {
        users: {
          some: {
            userId,
          },
        },
      },
      include: {
        users: true,
      },
    });
  }
}
