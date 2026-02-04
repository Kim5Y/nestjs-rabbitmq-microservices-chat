import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';

@Injectable()
export class ChatClient {
  private client: ClientProxy;

  constructor(private readonly configService: ConfigService) {
    const rmqUrl = this.configService.get<string>('RABBITMQ_URL');
    const queue =
      this.configService.get<string>('RABBITMQ_CHAT_QUEUE') || 'chat_queue';

    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl || 'amqp://localhost:5672'],
        queue: queue,
        queueOptions: { durable: true },
      },
    } as any);
  }

  createConversation(userIds: number[]) {
    return this.client.send('chat.create_conversation', { userIds });
  }

  sendMessage(conversationId: number, senderId: number, content: string) {
    return this.client.emit('chat.send_message', {
      conversationId,
      senderId,
      content,
    });
  }

  getMessages(conversationId: number) {
    return this.client.send('chat.get_messages', { conversationId });
  }

  getUserConversations(userId: number) {
    return this.client.send('chat.get_user_conversations', { userId });
  }
}
