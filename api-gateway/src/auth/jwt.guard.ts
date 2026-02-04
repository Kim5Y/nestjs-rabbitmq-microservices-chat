import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { AuthClient } from './auth.client';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly authClient: AuthClient) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers.authorization;
    if (!auth) return false;
    const token = auth.split(' ')[1];
    const user = await firstValueFrom(this.authClient.validateToken(token));
    if (!user) return false;
    req.user = user;
    return true;
  }
}