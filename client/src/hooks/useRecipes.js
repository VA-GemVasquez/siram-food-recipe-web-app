import { useState, useEffect, useCallback, useRef } from 'react';
import { recipeService } from '../services/recipeService';

/**
 * Custom hook for fetching and filtering recipes.
 */
const useRecipes = (initialParams = {}) => {
  const [recipes, setRecipes]       = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);
  const [params, setParams]         = useState({ page: 1, limit: 12, sort: 'newest', ...initialParams });

  const abortRef = useRef(null);

  const fetchRecipes = useCallback(async (queryParams) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);
    try {
      const response = await recipeService.getAll(queryParams);
      const { data } = response.data;
      setRecipes(data.recipes || []);
      setPagination(data.pagination || null);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load recipes.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes(params);
  }, [params, fetchRecipes]);

  const updateParams = useCallback((newParams) => {
    setParams((prev) => ({ ...prev, ...newParams, page: newParams.page ?? 1 }));
  }, []);

  return { recipes, pagination, loading, error, params, updateParams, refetch: () => fetchRecipes(params) };
};

export default useRecipes;
