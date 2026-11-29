import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Pencil, Trash2, Clock, Users, ChefHat, Calendar,
} from 'lucide-react';
import { recipeService } from '../services/recipeService';
import { formatTime, formatDate, difficultyColor, formatQuantity } from '../utils/formatters';
import Loading from '../components/Loading';
import ConfirmDialog from '../components/ConfirmDialog';
import Reveal from '../components/Reveal';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe]           = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting]       = useState(false);
  const [toast, setToast]             = useState(null);

  useEffect(() => {
    setLoading(true);
    recipeService.getById(id)
      .then((r) => setRecipe(r.data.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await recipeService.remove(id);
      navigate('/recipes', { state: { toast: 'Recipe deleted successfully.' } });
    } catch (e) {
      setToast({ type: 'error', msg: e.message });
      setShowConfirm(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Loading message="Loading recipe…" count={1} />
    </div>
  );
  if (error)   return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <div className="bg-chili-50 border border-chili-400 rounded-md p-4">
        <p className="text-chili-400 font-medium">{error}</p>
      </div>
      <Link to="/recipes" className="btn-ghost mt-4 inline-flex">← Back to Recipes</Link>
    </div>
  );
  if (!recipe) return null;

  const {
    recipe_name, description, image_url, category_name,
    preparation_time, cooking_time, servings, difficulty,
    created_at, ingredients = [], instructions = [],
  } = recipe;

  const totalTime = (preparation_time || 0) + (cooking_time || 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 content-fade-in">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded border text-sm font-medium shadow-warm-md ${
            toast.type === 'error'
              ? 'bg-chili-50 border-chili-400 text-chili-400'
              : 'bg-leaf-50 border-leaf text-leaf'
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Back + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <Link to="/recipes" className="btn-ghost text-sm">
          <ArrowLeft size={15} />
          Back to Recipes
        </Link>
        <div className="flex gap-2">
          <Link to={`/recipes/${id}/edit`} className="btn-secondary text-sm">
            <Pencil size={14} />
            Edit
          </Link>
          <button onClick={() => setShowConfirm(true)} className="btn-danger text-sm">
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="rounded-md overflow-hidden h-56 sm:h-80 mb-8 border border-cream-300 shadow-warm">
        <img
          src={image_url || PLACEHOLDER}
          alt={recipe_name}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
      </div>

      {/* Title + Meta */}
      <div className="mb-6">
        {category_name && (
          <p className="text-xs font-medium text-chili uppercase tracking-widest mb-2">{category_name}</p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-brown leading-tight">
          {recipe_name}
        </h1>
        {description && (
          <p className="text-brown-700 mt-3 text-base leading-relaxed max-w-2xl">{description}</p>
        )}
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 py-4 border-y border-cream-300 text-sm text-brown-700">
        {preparation_time > 0 && (
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-brown-700" />
            Prep: <strong className="text-brown ml-1">{formatTime(preparation_time)}</strong>
          </span>
        )}
        {cooking_time > 0 && (
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-brown-700" />
            Cook: <strong className="text-brown ml-1">{formatTime(cooking_time)}</strong>
          </span>
        )}
        {servings > 0 && (
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-brown-700" />
            <strong className="text-brown">{servings}</strong> servings
          </span>
        )}
        {difficulty && (
          <span className="flex items-center gap-1.5">
            <ChefHat size={14} className="text-brown-700" />
            <span className={`badge ${difficultyColor(difficulty)}`}>{difficulty}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Ingredients */}
        <Reveal className="md:col-span-2">
          <div className="bg-soft-white border border-cream-300 rounded-md p-5 h-fit shadow-warm">
            <h2 className="font-display text-lg font-bold text-brown mb-4">
              Ingredients
              <span className="ml-2 text-sm font-normal font-sans text-brown-700">({ingredients.length})</span>
            </h2>
            {ingredients.length > 0 ? (
              <ul className="space-y-2.5">
                {ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-chili mt-2 flex-shrink-0 block" />
                    <span className="text-brown-700">
                      {ing.quantity ? `${formatQuantity(ing.quantity)} ${ing.unit || ''}`.trim() + ' — ' : ''}
                      <span className="text-brown font-medium">{ing.ingredient_name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-brown-700 text-sm">No ingredients listed.</p>
            )}
          </div>
        </Reveal>

        {/* Instructions */}
        <Reveal className="md:col-span-3" delay={80}>
          <div className="bg-soft-white border border-cream-300 rounded-md p-5 shadow-warm">
            <h2 className="font-display text-lg font-bold text-brown mb-4">Instructions</h2>
            {instructions.length > 0 ? (
              <ol className="space-y-5">
                {instructions.map((ins, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-7 h-7 rounded bg-chili text-soft-white text-xs font-bold flex items-center justify-center">
                      {ins.step_number || i + 1}
                    </span>
                    <p className="text-brown leading-relaxed pt-1 text-sm">{ins.instruction}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-brown-700 text-sm">No instructions added.</p>
            )}
          </div>
        </Reveal>
      </div>

      {/* Footer meta */}
      <div className="flex items-center gap-2 mt-8 pt-5 border-t border-cream-300 text-xs text-brown-700">
        <Calendar size={12} />
        Added on {formatDate(created_at)}
        {totalTime > 0 && (
          <>
            <span className="mx-1">·</span>
            Total: {formatTime(totalTime)}
          </>
        )}
      </div>

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Recipe"
        message={`Are you sure you want to delete "${recipe_name}"? This action cannot be undone.`}
        confirmLabel="Delete Recipe"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        isLoading={deleting}
      />
    </div>
  );
}
