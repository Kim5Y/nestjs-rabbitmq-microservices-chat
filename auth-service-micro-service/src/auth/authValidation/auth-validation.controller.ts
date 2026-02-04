import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AuthValidationService } from './auth-validation.service';

@Controller()
export class AuthValidationController {
  constructor(private readonly authService: AuthValidationService) {}
  @MessagePattern('auth.verify')
  veryfyUser(data: { token: string }) {
    return this.authService.validateToken(data);
  }
}
