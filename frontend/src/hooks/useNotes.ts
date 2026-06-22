import { useState, useEffect, useCallback } from 'react';
import { Note, CreateNotePayload, UpdateNotePayload } from '../types';
import { notesApi } from '../services/notes.api';
import { useToast } from '../context/ToastContext';
import { extractErrorMessage } from '../utils/extractErrorMessage';

export function useNotes(archived: boolean, categoryId?: number) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await notesApi.getAll(archived, categoryId);
      setNotes(data);
    } catch (error) {
      showToast(extractErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [archived, categoryId, showToast]);

  useEffect(() => { fetch(); }, [fetch]);

  const create = async (payload: CreateNotePayload) => {
    try {
      const note = await notesApi.create(payload);
      setNotes(prev => [note, ...prev]);
      return note;
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const update = async (id: number, payload: UpdateNotePayload) => {
    try {
      const note = await notesApi.update(id, payload);
      setNotes(prev => prev.map(n => n.id === id ? note : n));
      return note;
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const toggleArchive = async (id: number) => {
    try {
      await notesApi.toggleArchive(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const remove = async (id: number) => {
    try {
      await notesApi.delete(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const addCategory = async (noteId: number, categoryId: number) => {
    try {
      const note = await notesApi.addCategory(noteId, categoryId);
      setNotes(prev => prev.map(n => n.id === noteId ? note : n));
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const removeCategory = async (noteId: number, catId: number) => {
    try {
      const note = await notesApi.removeCategory(noteId, catId);
      setNotes(prev => prev.map(n => n.id === noteId ? note : n));
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  return { notes, loading, create, update, toggleArchive, remove, addCategory, removeCategory, refetch: fetch };
}
