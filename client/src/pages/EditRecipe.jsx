import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
      <div className="bg-chili-50 border border-chili-400 rounded-md p-4">
        <p className="text-chili-400 font-medium">{pageError}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-brown">Edit Recipe</h1>
        <p className="text-brown-700 mt-1">Update the details for <strong>{recipe?.recipe_name}</strong></p>
      </div>

      {submitError && (
        <div className="mb-6 p-4 bg-chili-50 border border-chili-400 rounded-md text-chili-400 text-sm">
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
