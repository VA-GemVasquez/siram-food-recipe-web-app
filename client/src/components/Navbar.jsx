import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Plus } from 'lucide-react';

const links = [
  { to: '/',           label: 'Home' },
  { to: '/recipes',    label: 'Recipes' },
  { to: '/categories', label: 'Categories' },
];

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-soft-white border-b border-cream-300 shadow-warm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo — always visible */}
          <Link to="/" className="flex items-center gap-2">
            <UtensilsCrossed size={18} className="text-chili" />
            <span className="font-display text-lg font-bold text-brown tracking-tight">
              Siram
            </span>
          </Link>

          {/* Desktop nav links + CTA — hidden on mobile (BottomNav takes over) */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-chili border-b-2 border-chili pb-0.5'
                      : 'text-brown-700 hover:text-brown'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => navigate('/recipes/add')}
              className="btn-primary text-sm"
            >
              <Plus size={15} />
              Add Recipe
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
