import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { recipeService } from '../services/recipeService';
import { categoryService } from '../services/categoryService';
import RecipeForm from '../components/RecipeForm';
import Loading from '../components/Loading';

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe]         = useState(null);
  const [categories, setCategories] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [isLoading, setIsLoading]   = useState(false);
  const [pageError, setPageError]   = useState(null);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    Promise.all([
      recipeService.getById(id),
      categoryService.getAll(),
    ])
      .then(([recipeRes, catRes]) => {
        setRecipe(recipeRes.data.data);
        setCategories(catRes.data.data || []);
      })
      .catch((e) => setPageError(e.message))
      .finally(() => setPageLoading(false));
  }, [id]);

  const handleSubmit = async (payload) => {
    setIsLoading(true);
    setSubmitError(null);
    try {
      await recipeService.update(id, payload);
      navigate(`/recipes/${id}`, { state: { toast: 'Recipe updated successfully!' } });
    } catch (e) {
      setSubmitError(e.message || 'Failed to update recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (pageLoading) return <Loading message="Loading recipe…" />;
  if (pageError)   return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-red-500 font-medium">{pageError}</p>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 page-enter">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-siram-light flex items-center justify-center">
            <Pencil size={20} className="text-primary" />
          </div>
          <h1 className="font-display text-3xl font-bold text-siram-text">Edit Recipe</h1>
        </div>
        <p className="text-siram-muted">Update the details for <strong>{recipe?.recipe_name}</strong></p>
      </div>

      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
          {submitError}
        </div>
      )}

      <RecipeForm
        initialData={recipe}
        categories={categories}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        submitLabel="Save Changes"
      />
    </div>
  );
}
