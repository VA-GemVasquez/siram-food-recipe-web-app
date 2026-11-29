import { Link } from 'react-router-dom';
import { Clock, Users } from 'lucide-react';
import { formatTime, difficultyColor, truncate } from '../utils/formatters';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80';

export default function RecipeCard({ recipe }) {
  const {
    id,
    recipe_name,
    description,
    image_url,
    category_name,
    cooking_time,
    servings,
    difficulty,
  } = recipe;

  return (
    <Link
      to={`/recipes/${id}`}
      className="card group overflow-hidden block hover:border-stone-300 transition-colors duration-150"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-siram-light">
        <img
          src={image_url || PLACEHOLDER}
          alt={recipe_name}
          className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
          loading="lazy"
        />
        {difficulty && (
          <span className={`absolute top-2 right-2 badge ${difficultyColor(difficulty)}`}>
            {difficulty}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {category_name && (
          <p className="text-xs text-primary font-medium mb-1 uppercase tracking-wide">{category_name}</p>
        )}
        <h3 className="font-display text-base font-bold text-siram-text group-hover:text-primary transition-colors line-clamp-1">
          {recipe_name}
        </h3>
        {description && (
          <p className="text-siram-muted text-xs mt-1 line-clamp-2 leading-relaxed">
            {truncate(description, 90)}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-2 mt-3 text-xs text-siram-muted">
          {cooking_time > 0 && (
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {formatTime(cooking_time)}
            </span>
          )}
          {cooking_time > 0 && servings > 0 && <span>·</span>}
          {servings > 0 && (
            <span className="flex items-center gap-1">
              <Users size={11} />
              {servings} servings
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
