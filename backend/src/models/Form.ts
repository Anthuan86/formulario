import { dbRun, dbGet, dbAll } from '../config/database';

export interface Form {
  id?: number;
  user_id: number;
  form_type: string;
  form_data: string;
  signature?: string;
  created_at?: Date;
}

export class FormModel {
  static async create(userId: number, formType: string, formData: any, signature?: string): Promise<number> {
    const result: any = await dbRun(
      'INSERT INTO forms (user_id, form_type, form_data, signature) VALUES (?, ?, ?, ?)',
      [userId, formType, JSON.stringify(formData), signature]
    );
    return result.lastID;
  }

  static async findById(id: number): Promise<Form | undefined> {
    return await dbGet('SELECT * FROM forms WHERE id = ?', [id]) as Form | undefined;
  }

  static async findByUserId(userId: number): Promise<Form[]> {
    return await dbAll('SELECT * FROM forms WHERE user_id = ? ORDER BY created_at DESC', [userId]) as Form[];
  }

  static async findByUserIdAndType(userId: number, formType: string): Promise<Form[]> {
    return await dbAll(
      'SELECT * FROM forms WHERE user_id = ? AND form_type = ? ORDER BY created_at DESC',
      [userId, formType]
    ) as Form[];
  }

  static async deleteById(id: number, userId: number): Promise<void> {
    await dbRun('DELETE FROM forms WHERE id = ? AND user_id = ?', [id, userId]);
  }
}
