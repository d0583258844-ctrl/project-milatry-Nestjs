import {
  Table,
  Column,
  Model,
  PrimaryKey,
  AutoIncrement,
  DataType,
  NotEmpty,
} from 'sequelize-typescript';
import { Role } from 'src/auth/role.enum';

@Table
export class User extends Model {
 
  @Column({ type: DataType.STRING })
  username: string;

  @Column({ type: DataType.STRING })
  password: string;

  @Column({ type: DataType.STRING })
  role: string;
}
