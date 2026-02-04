import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserDTO } from './dto/registration.dto';
import type { Response, Request } from 'express';
import { LoginDto } from './dto';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { AccessTokenGuard } from './guards/accessToken.guard';
import { GetUser } from './decorators/get-user.decoratro';
import { PUBLIC_KEY } from './constants';

type User = { userId: number; email: string };
@Controller('auth')
export class AuthController {
  private logger = new Logger(AuthController.name);
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body() user: UserDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { access_token, refresh_token } =
      await this.authService.register(user);
    return {
      success: true,
      access_token,
      refresh_token,
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async logIn(
    @Body() userDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{
    success: boolean;
    access_token: string;
    refresh_token: string;
  }> {
    const { refreshToken, accessToken } = await this.authService.logIn(userDto);
    return {
      success: true,
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }
  @UseGuards(AccessTokenGuard)
  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  async refresh(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @GetUser('id') id: number,
  ) {
    const refreshToken = req.cookies['refresh_token'];
    if (!refreshToken) throw new UnauthorizedException('invalid cookies');
    const { rToken, newAccessToken } = await this.authService.refresh(
      refreshToken,
      id,
    );
    return {
      success: true,
      access_token: newAccessToken,
      refresh_token: rToken,
    };
  }

  @UseGuards(AccessTokenGuard)
  @HttpCode(HttpStatus.OK)
  @Post('logout')
  async logout(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @GetUser('id') id: number,
  ) {
    const refreshToken = req.cookies['refresh_token'];
    if (!refreshToken) throw new UnauthorizedException();
    const logoutUser = await this.authService.logOut(id, refreshToken);

    return {
      success: true,
      message: 'successfully logged out user',
    };
  }

  @UseGuards(AccessTokenGuard)
  @HttpCode(HttpStatus.OK)
  @Get('.well-known/jwks.json')
  async getPublicKey() {
    return {
      success: true,
      public_key: PUBLIC_KEY,
    };
  }
}
