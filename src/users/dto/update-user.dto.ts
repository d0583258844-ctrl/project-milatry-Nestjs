import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { Role } from 'src/auth/role.enum';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    username?: string | undefined;
    password?: string | undefined;
    role?: Role | undefined;
}
