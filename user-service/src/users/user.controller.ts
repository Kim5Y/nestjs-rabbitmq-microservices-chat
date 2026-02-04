import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { UserService } from './users.service';
import { GetUser } from 'src/decorator/getUser.decorator';
import type { User } from 'generated/prisma/client';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern('user.getProfile')
  userProfile(data: { userId: number }) {
    return this.userService.userProfile(data.userId);
  }

  @MessagePattern('user.getProfile')
  friendsList() {}

  @MessagePattern('friend.add')
  addNewFriend(@Payload() data: {userId: number, friendId: number}) {
    return this.userService.addNewFriend(data);
  }
}
