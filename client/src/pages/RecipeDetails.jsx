import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Pencil, Trash2, Clock, Users, ChefHat,
  Calendar, Tag, CheckCircle2,
} from 'lucide-react';
import { recipeService } from '../services/recipeService';
import { formatTime, formatDate, difficultyColor, formatQuantity } from '../utils/formatters';
import Loading from '../components/Loading';
import ConfirmDialog from '../components/ConfirmDialog';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe]         = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting]     = useState(false);
  const [toast, setToast]           = useState(null);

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

  if (loading) return <Loading message="Loading recipe…" />;
  if (error)   return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-red-500 font-medium text-lg">{error}</p>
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 page-enter">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {toast.msg}
        </div>
      )}

      {/* Back + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <Link to="/recipes" className="btn-ghost text-sm">
          <ArrowLeft size={16} />
          Back to Recipes
        </Link>
        <div className="flex gap-2">
          <Link to={`/recipes/${id}/edit`} className="btn-secondary text-sm">
            <Pencil size={15} />
            Edit
          </Link>
          <button onClick={() => setShowConfirm(true)} className="btn-danger text-sm">
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="rounded-2xl overflow-hidden h-64 sm:h-96 mb-8 shadow-card">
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
          <span className="badge bg-siram-light text-primary mb-3 inline-flex items-center gap-1">
            <Tag size={11} /> {category_name}
          </span>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-siram-text leading-tight">
          {recipe_name}
        </h1>
        {description && (
          <p className="text-siram-muted mt-3 text-base leading-relaxed max-w-2xl">{description}</p>
        )}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { icon: <Clock size={18} className="text-primary" />, label: 'Prep Time',   value: formatTime(preparation_time) },
          { icon: <Clock size={18} className="text-secondary" />, label: 'Cook Time', value: formatTime(cooking_time) },
          { icon: <Users size={18} className="text-primary" />, label: 'Servings',    value: servings ? `${servings} pax` : 'N/A' },
          { icon: <ChefHat size={18} className="text-primary" />, label: 'Difficulty', value: difficulty || 'N/A',
            extra: difficulty ? <span className={`badge ${difficultyColor(difficulty)} text-xs`}>{difficulty}</span> : null },
        ].map((stat) => (
          <div key={stat.label} className="card p-4 flex flex-col items-center text-center gap-1">
            {stat.icon}
            <span className="text-xs text-siram-muted uppercase tracking-wide font-medium">{stat.label}</span>
            {stat.extra || <span className="font-bold text-siram-text text-sm">{stat.value}</span>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Ingredients */}
        <div className="md:col-span-2">
          <div className="card p-6 h-fit">
            <h2 className="font-display text-xl font-bold text-siram-text mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-siram-light flex items-center justify-center text-primary text-sm">🥘</span>
              Ingredients
              <span className="ml-auto text-sm font-normal text-siram-muted">{ingredients.length} items</span>
            </h2>
            {ingredients.length > 0 ? (
              <ul className="space-y-2.5">
                {ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-siram-muted">
                      {ing.quantity ? `${formatQuantity(ing.quantity)} ${ing.unit || ''}`.trim() + ' — ' : ''}
                      <span className="text-siram-text font-medium">{ing.ingredient_name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-siram-muted text-sm">No ingredients listed.</p>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="md:col-span-3">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-siram-text mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-siram-light flex items-center justify-center text-primary text-sm">📋</span>
              Instructions
            </h2>
            {instructions.length > 0 ? (
              <ol className="space-y-5">
                {instructions.map((ins, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-sm">
                      {ins.step_number || i + 1}
                    </div>
                    <p className="text-siram-text leading-relaxed pt-1 text-sm">{ins.instruction}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-siram-muted text-sm">No instructions added.</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer meta */}
      <div className="flex items-center gap-2 mt-8 pt-6 border-t border-siram-border text-xs text-siram-muted">
        <Calendar size={13} />
        Added on {formatDate(created_at)}
        {totalTime > 0 && (
          <>
            <span className="mx-2">·</span>
            <Clock size={13} />
            Total time: {formatTime(totalTime)}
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
