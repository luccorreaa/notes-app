import axios from 'axios';
import { Category } from '../types';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? '/api' });

export const categoriesApi = {
  getAll: () =>
    api.get<Category[]>('/categories').then(r => r.data),

  create: (name: string) =>
    api.post<Category>('/categories', { name }).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/categories/${id}`),
};
