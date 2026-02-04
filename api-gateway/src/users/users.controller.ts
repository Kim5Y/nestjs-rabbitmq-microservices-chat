import { Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { UserClient } from './user.client';
import { JwtAuthGuard } from 'src/auth/jwt.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly userClient: UserClient) {}

  @Get('me')
  async getMe(@Req() req: any) {
    return firstValueFrom(this.userClient.getProfile(req.user.id));
  }

  @Post('friends/:id')
  async addFriend(@Req() req: any, @Param('id') targetId: number) {
    return firstValueFrom(this.userClient.addFriend(req.user.id, targetId));
  }
}