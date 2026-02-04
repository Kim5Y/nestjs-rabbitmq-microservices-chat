import { Module } from '@nestjs/common';
import { PrismaModule } from './Prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { ChatModule } from './chat/chat.module';

@Module({
  imports: [PrismaModule, ConfigModule.forRoot({ isGlobal: true }), ChatModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
