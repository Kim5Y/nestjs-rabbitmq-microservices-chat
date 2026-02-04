import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatClient } from './chat.client';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  private logger = new Logger(ChatGateway.name);

  constructor(private readonly chatClient: ChatClient) {}

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody()
    data: { conversationId: number; senderId: number; content: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`Message received: ${JSON.stringify(data)}`);
    const message = await this.chatClient.sendMessage(
      data.conversationId,
      data.senderId,
      data.content,
    );
    return message;
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() data: { conversationId: number },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`conversation-${data.conversationId}`);
    return { event: 'joinedRoom', room: `conversation-${data.conversationId}` };
  }
}
