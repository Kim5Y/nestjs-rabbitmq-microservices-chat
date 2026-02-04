import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UserClient } from './user.client';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [UsersController],
  providers: [UserClient],
})
export class UserModule {}
