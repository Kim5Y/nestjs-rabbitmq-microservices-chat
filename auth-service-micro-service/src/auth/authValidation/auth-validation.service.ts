import { Injectable, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PUBLIC_KEY } from '../constants';

@Injectable()
export class AuthValidationService {
  constructor(private readonly jwtService: JwtService) {}

  validateToken(data: { token: string }) {
    try {
      const token = data.token;
      const payload = this.jwtService.verify(token, {
        publicKey: PUBLIC_KEY,
        algorithms: ['RS256'],
      });
      return {
        id: payload.sub,
        email: payload.email,
      };
    } catch (error) {
      return false;
    }
  }
}
