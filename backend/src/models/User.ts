import { dbRun, dbGet, dbAll } from '../config/database';
import bcrypt from 'bcryptjs';

export interface User {
  id?: number;
  username: string;
  email: string;
  password: string;
  created_at?: Date;
}

export class UserModel {
  static async create(username: string, email: string, password: string): Promise<number> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result: any = await dbRun(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );
    return result.lastID;
  }

  static async findByEmail(email: string): Promise<User | undefined> {
    return await dbGet('SELECT * FROM users WHERE email = ?', [email]) as User | undefined;
  }

  static async findByUsername(username: string): Promise<User | undefined> {
    return await dbGet('SELECT * FROM users WHERE username = ?', [username]) as User | undefined;
  }

  static async findById(id: number): Promise<User | undefined> {
    return await dbGet('SELECT * FROM users WHERE id = ?', [id]) as User | undefined;
  }

  static async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}
