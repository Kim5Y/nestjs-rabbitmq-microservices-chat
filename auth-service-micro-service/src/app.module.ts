import { Module } from '@nestjs/common';
import { PrismaModule } from './Prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { AuthValidationModule } from './auth/authValidation/auth-validation.module';
@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true }),
    AuthValidationModule,
  ],
})
export class AppModule {}
