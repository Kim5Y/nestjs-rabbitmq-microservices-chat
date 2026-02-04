import { Module } from '@nestjs/common';
import { AuthValidationService } from './auth-validation.service';
import { AuthValidationController } from './auth-validation.controller';
import { AuthModule } from '../auth.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [AuthModule, JwtModule],
  providers: [AuthValidationService],
  controllers: [AuthValidationController],
})
export class AuthValidationModule {}
