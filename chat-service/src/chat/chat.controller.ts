import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ChatService } from './chat.service';

@Controller()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @MessagePattern('chat.create_conversation')
  createConversation(@Payload() data: { userIds: number[] }) {
    return this.chatService.createConversation(data.userIds);
  }

  @MessagePattern('chat.send_message')
  sendMessage(
    @Payload()
    data: {
      conversationId: number;
      senderId: number;
      content: string;
    },
  ) {
    return this.chatService.sendMessage(
      data.conversationId,
      data.senderId,
      data.content,
    );
  }

  @MessagePattern('chat.get_messages')
  getMessages(@Payload() data: { conversationId: number }) {
    return this.chatService.getMessages(data.conversationId);
  }

  @MessagePattern('chat.get_user_conversations')
  getUserConversations(@Payload() data: { userId: number }) {
    return this.chatService.getUserConversations(data.userId);
  }
}
