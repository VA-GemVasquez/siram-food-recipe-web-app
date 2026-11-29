import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { recipeService } from '../services/recipeService';
import { categoryService } from '../services/categoryService';
import RecipeForm from '../components/RecipeForm';

export default function AddRecipe() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading]   = useState(false);
  const [error, setError]           = useState(null);

  useEffect(() => {
    categoryService.getAll()
      .then((r) => setCategories(r.data.data || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (payload) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await recipeService.create(payload);
      const newId = response.data.data?.id;
      navigate(newId ? `/recipes/${newId}` : '/recipes', {
        state: { toast: 'Recipe created successfully!' },
      });
    } catch (e) {
      setError(e.message || 'Failed to create recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 page-enter">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-siram-text">Add Recipe</h1>
        <p className="text-siram-muted mt-1">Share a new recipe with the community</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
          {error}
        </div>
      )}

      <RecipeForm
        categories={categories}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        submitLabel="Create Recipe"
      />
    </div>
  );
}
