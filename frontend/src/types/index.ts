export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface Form {
  id?: number;
  user_id: number;
  form_type: string;
  form_data: any;
  signature?: string;
  created_at?: string;
}

export type FormType =
  | 'registro_asistencia'
  | 'chequeo_medico'
  | 'inspeccion_escaleras'
  | 'lista_verificacion_escaleras';
