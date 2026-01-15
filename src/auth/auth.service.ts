import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/entities/user.entity';
import { where } from 'sequelize';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    // @Inject('USERS_REPOSITORY') private usersRepository: typeof User,
  ) {}

  async signIn(username: string, pass: string): Promise<{ access_token: string } | any> {
    const user = await this.usersService.findOneusername(username);
    if (!user) {
      return 'user is not defind'
    }
    const passwordChek = bcrypt.compare(pass, user.password);
    if (!passwordChek) {
      throw new UnauthorizedException();
    }


    const payload = { username: user.username };
    return {
      // 💡 Here the JWT secret key that's used for signing the payload
      // is the key that was passsed in the JwtModule
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async register(createAuthDto: CreateAuthDto): Promise<object | void> {
    // await this.usersRepository.create({
    //   ...CreateUserDto,
    //   password: await bcrypt.hash(createAuthDto.password, 10),
    // });

    return { message: 'user created successfuly' };
  }
}
