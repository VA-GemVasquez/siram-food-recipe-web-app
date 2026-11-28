import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Menu, X, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: '/',          label: 'Home' },
    { to: '/recipes',   label: 'Recipes' },
    { to: '/categories', label: 'Categories' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-siram-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <UtensilsCrossed size={18} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold text-siram-text">
              Siram
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-siram-light text-primary'
                      : 'text-siram-muted hover:text-siram-text hover:bg-gray-50'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => navigate('/recipes/add')}
              className="ml-3 btn-primary text-sm"
            >
              <PlusCircle size={16} />
              Add Recipe
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-xl text-siram-muted hover:bg-gray-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-3 pb-4 border-t border-siram-border space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? 'bg-siram-light text-primary' : 'text-siram-muted hover:bg-gray-50'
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
                <PlusCircle size={16} />
                Add Recipe
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
