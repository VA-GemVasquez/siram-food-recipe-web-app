import { Link } from 'react-router-dom';
import { Clock, Users, ChefHat, Flame } from 'lucide-react';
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
      className="card group overflow-hidden block"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-siram-light">
        <img
          src={image_url || PLACEHOLDER}
          alt={recipe_name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
          loading="lazy"
        />
        {category_name && (
          <span className="absolute top-3 left-3 badge bg-white/90 text-siram-text shadow-sm">
            {category_name}
          </span>
        )}
        {difficulty && (
          <span className={`absolute top-3 right-3 badge ${difficultyColor(difficulty)}`}>
            {difficulty}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-bold text-siram-text group-hover:text-primary transition-colors line-clamp-1">
          {recipe_name}
        </h3>
        {description && (
          <p className="text-siram-muted text-sm mt-1 line-clamp-2 leading-relaxed">
            {truncate(description, 90)}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-3 mt-3 text-xs text-siram-muted">
          {cooking_time > 0 && (
            <span className="flex items-center gap-1">
              <Clock size={12} className="text-primary" />
              {formatTime(cooking_time)}
            </span>
          )}
          {servings > 0 && (
            <span className="flex items-center gap-1">
              <Users size={12} className="text-primary" />
              {servings} servings
            </span>
          )}
          {difficulty && (
            <span className="flex items-center gap-1">
              <ChefHat size={12} className="text-primary" />
              {difficulty}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
