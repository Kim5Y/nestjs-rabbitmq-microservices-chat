import { HttpService } from '@nestjs/axios';
import { response, type Response, type Request } from 'express';
import {
  Body,
  Controller,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
@Controller('auth')
export class AuthController {
  constructor(private readonly http: HttpService) {}
  @HttpCode(HttpStatus.CREATED)
  @Post('register')
  async createAccount(
    @Body() user: any,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      const response: any = await firstValueFrom(
        this.http.post('/auth/register', {
          ...user,
        }),
      );
      res.cookie('refresh_token', response.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: 'auth/refresh',
      });
      return {
        access_token: response.data['access_token'],
      };
    } catch (error) {
      throw new HttpException(error.code, error.status);
    }
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() user: any, @Res({ passthrough: true }) res: Response) {
    try {
      const response: any = await firstValueFrom(
        this.http.post('/auth/login', {
          ...user,
        }),
      );
      res.cookie('refresh_token', response.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: 'auth/refresh',
      });
      return {
        access_token: response['data'].access_token,
      };
    } catch (error) {
      throw new HttpException(error.code, error.status);
    }
  }

  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  async refresh(
    @Body() user: any,
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
  ) {
    try {
      const refreshToken = req.cookies['refresh_token'];
      if (!refreshToken) {
        throw new HttpException('No refresh token', HttpStatus.UNAUTHORIZED);
      }

      console.log({ refreshToken });
      const response: any = await firstValueFrom(
        this.http.post(
          '/auth/refresh',
          {},
          {
            headers: {
              Cookie: `refresh_token=${refreshToken}`,
            },
          },
        ),
      );
      res.cookie('refresh_token', response.data.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: 'auth/refresh',
      });
      return {
        access_token: response.data.access_token,
      };
    } catch (error) {
      throw new HttpException(error.code, error.status);
    }
  }
}
