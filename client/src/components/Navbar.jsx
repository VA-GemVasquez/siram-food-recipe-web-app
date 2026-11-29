import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Menu, X, Plus } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: '/',           label: 'Home' },
    { to: '/recipes',    label: 'Recipes' },
    { to: '/categories', label: 'Categories' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <UtensilsCrossed size={18} className="text-primary" />
            <span className="font-display text-lg font-bold text-siram-text tracking-tight">
              Siram
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-primary border-b-2 border-primary pb-0.5'
                      : 'text-siram-muted hover:text-siram-text'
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

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded text-siram-muted hover:text-siram-text"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-3 pb-4 border-t border-stone-200 space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded text-sm font-medium transition-colors ${
                    isActive ? 'text-primary bg-siram-light' : 'text-siram-muted hover:text-siram-text hover:bg-stone-50'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="pt-2 px-1">
              <button
                onClick={() => { navigate('/recipes/add'); setOpen(false); }}
                className="btn-primary w-full justify-center text-sm"
              >
                <Plus size={15} />
                Add Recipe
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
