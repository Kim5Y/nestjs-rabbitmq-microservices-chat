import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
@Injectable()
export class UserClient {
  private client: ClientProxy;
  constructor(private configService: ConfigService) {
    const rmqUrl = this.configService.get<string>('RABBITMQ_URL');
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl || 'amqp://localhost:5672'],
        queue: 'user_queue',
        queueOptions: { durable: true },
      },
    } as any);
  }
  getProfile(userId: number) {
    return this.client.send('user.getProfile', { userId });
  }

  addFriend(userId: number, friendId: number) {
    return this.client.send('friend.add', {
      userId,
      friendId,
    });
  }
}
