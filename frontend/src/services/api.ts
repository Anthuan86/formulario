import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  register: async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },
};

export const formService = {
  create: async (formType: string, formData: any, signature?: string) => {
    const response = await api.post('/forms', { formType, formData, signature });
    return response.data;
  },
  getAll: async () => {
    const response = await api.get('/forms');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/forms/${id}`);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/forms/${id}`);
    return response.data;
  },
};

export default api;
