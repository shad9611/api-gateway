import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { NATS_SERVICE } from 'src/config';
import { AuthGuard } from './auth.guard';
import { Token } from './decorators/token.decorator';
import { User } from './decorators/user.decorator';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { User as IUser } from './entities/auth.entity';

@Controller('auth')
export class AuthController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) { }

  @Post('register')
  register(@Body() registerUserDto: RegisterUserDto) {
    return this.client.send('auth.register', registerUserDto)
      .pipe(
        catchError(err => {
          throw new RpcException(err);
        }
        ))
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.client.send('auth.login', loginUserDto)
      .pipe(
        catchError(err => {
          throw new RpcException(err);
        }
        ))
  }

  @UseGuards(AuthGuard)
  @Get('verify')
  verify(@User() user: IUser, @Token() token: string) {
    return {
      user, token
    };
  }
}
