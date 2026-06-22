import { useState, useEffect } from 'react';
import { Category } from '../types';
import { categoriesApi } from '../services/categories.api';
import { useToast } from '../context/ToastContext';
import { extractErrorMessage } from '../utils/extractErrorMessage';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    categoriesApi.getAll()
      .then(setCategories)
      .catch(error => showToast(extractErrorMessage(error)));
  }, [showToast]);

  const create = async (name: string) => {
    try {
      const category = await categoriesApi.create(name);
      setCategories(prev => [...prev, category].sort((a, b) => a.name.localeCompare(b.name)));
      return category;
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  const remove = async (id: number) => {
    try {
      await categoriesApi.delete(id);
      setCategories(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      showToast(extractErrorMessage(error));
    }
  };

  return { categories, create, remove };
}
