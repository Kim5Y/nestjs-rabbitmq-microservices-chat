import { Injectable } from '@nestjs/common';
import { User } from 'generated/prisma/browser';
import { PrismaService } from 'src/Prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  async userProfile(id: number) {
    try {
      const [user, friends] = await this.prisma.$transaction([
        this.prisma.user.findUnique({
          where: {
            userId: id,
          },
        }),
        this.prisma.friend.findMany({
          where: {
            userId: id,
          },
        }),
      ]);
      return {
        user,
        friends,
      };
    } catch (error) {
      throw error;
    }
  }
  async friendsList() {}

  async addNewFriend(data: { userId: number; friendId: number }) {
    try {
      await this.prisma.friend.create({
        data: {
          userId: data.userId,
          friendId: data.friendId,
        },
      });
      return;
    } catch (error) {
      throw error;
    }
  }
}
