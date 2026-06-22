import axios from 'axios';
import { Note, CreateNotePayload, UpdateNotePayload } from '../types';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? '/api' });

export const notesApi = {
  getAll: (archived: boolean, categoryId?: number) =>
    api.get<Note[]>('/notes', {
      params: { archived, ...(categoryId ? { categoryId } : {}) },
    }).then(r => r.data),

  create: (payload: CreateNotePayload) =>
    api.post<Note>('/notes', payload).then(r => r.data),

  update: (id: number, payload: UpdateNotePayload) =>
    api.patch<Note>(`/notes/${id}`, payload).then(r => r.data),

  toggleArchive: (id: number) =>
    api.patch<Note>(`/notes/${id}/archive`).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/notes/${id}`),

  addCategory: (noteId: number, categoryId: number) =>
    api.post<Note>(`/notes/${noteId}/categories/${categoryId}`).then(r => r.data),

  removeCategory: (noteId: number, categoryId: number) =>
    api.delete<Note>(`/notes/${noteId}/categories/${categoryId}`).then(r => r.data),
};
