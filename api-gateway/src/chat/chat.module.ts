import { Module } from '@nestjs/common';
import { ChatClient } from './chat.client';
import { ConfigModule } from '@nestjs/config';

import { ChatGateway } from './chat.gateway';

@Module({
  imports: [ConfigModule],
  providers: [ChatClient, ChatGateway],
  exports: [ChatClient],
})
export class ChatModule {}
