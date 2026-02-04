import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
@Injectable()
export class AuthClient {
  private client: ClientProxy;
  constructor(private configService: ConfigService) {
    const rmqUrl = this.configService.get<string>('RABBITMQ_URL');
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl || 'amqp://localhost:5672'],
        queue: 'auth_queue',
        queueOptions: { durable: true },
      },
    } as any);
  }

  validateToken(token: string) {
    return this.client.send('auth.verify', { token });
  }
}
