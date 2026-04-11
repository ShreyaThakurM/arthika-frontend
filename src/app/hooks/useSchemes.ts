import { useState, useEffect } from 'react';
import { schemesService, Scheme, SchemeFilters } from '../services/schemes';

export function useSchemes(filters: SchemeFilters = {}) {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await schemesService.getAll(filters);
        setSchemes(data.schemes);
        setTotal(data.total);
      } catch (err) {
        setError('Failed to load schemes. Make sure the backend is running.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, [filters.state, filters.category, filters.type, filters.search, filters.page]);

  return { schemes, total, loading, error };
}

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  useEffect(() => {
    schemesService.getCategories().then(d => setCategories(d.categories));
  }, []);
  return categories;
}

export function useStates() {
  const [states, setStates] = useState<string[]>([]);
  useEffect(() => {
    schemesService.getStates().then(d => setStates(d.states));
  }, []);
  return states;
}