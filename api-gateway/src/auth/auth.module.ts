import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthClient } from './auth.client';
import { AuthController } from './auth.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        baseURL: configService.get('AUTH_SERVICE_URL'),
        timeout: 5000,
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [AuthClient],
  controllers: [AuthController],
  exports: [AuthClient],
})
export class AuthModule {}
