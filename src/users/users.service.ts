import { Body, Injectable, Inject } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @Inject('USERS_REPOSITORY') private usersRepository: typeof User,
  ) {}

 async register(objectUser: CreateUserDto): Promise< |any> {
    const bec = await bcrypt.hash(objectUser.password, 10)
    objectUser.password = bec
    return await this.usersRepository.create({...objectUser});
  }

  async findOne(id: string): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { id } });
  }

  async findOneusername(username: string): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { username } });
  }

  async getSoldiers() {
    return await this.usersRepository.findAll<User>({
      where: { role: 'soldier' },
    });
  }
  
  // async getAll() {
  //   return await this.usersRepository.findAll<User>({
  //   });
  // }

  async getComanders() {
    return await this.usersRepository.findAll<User>({
      where: { role: 'comander' },
    });
  }

  async update(userId: number, updateUserDto: UpdateUserDto) {
    await this.usersRepository.update(updateUserDto, { where: { userId } });
    return this.usersRepository.findOne({ where: { userId } });
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
