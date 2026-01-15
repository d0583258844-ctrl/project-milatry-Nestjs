import { Role } from '../role.enum';

export class CreateAuthDto {
  userId: number;
  userName: string;
  password:  string;
  role: Role;
}
