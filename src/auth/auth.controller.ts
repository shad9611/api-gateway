import { Body, Controller, Get, Post } from '@nestjs/common';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller('auth')
export class AuthController {
  constructor() { }

  @Post('register')
  register(@Body() registerUserDto: RegisterUserDto) {
    return registerUserDto
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return loginUserDto
  }

  @Get('verify')
  verify() {
    return '...verify';
  }
}
