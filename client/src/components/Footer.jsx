import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-siram-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <UtensilsCrossed size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-siram-text">Siram</span>
            <span className="text-siram-muted text-sm">– Recipe Collection</span>
          </div>

          <p className="text-siram-muted text-sm flex items-center gap-1">
            Made with <Heart size={13} className="text-primary fill-primary" /> for Filipino cuisine
          </p>

          <nav className="flex items-center gap-4 text-sm text-siram-muted">
            <Link to="/"          className="hover:text-primary transition-colors">Home</Link>
            <Link to="/recipes"   className="hover:text-primary transition-colors">Recipes</Link>
            <Link to="/categories" className="hover:text-primary transition-colors">Categories</Link>
            <Link to="/recipes/add" className="hover:text-primary transition-colors">Add Recipe</Link>
          </nav>
        </div>
        <p className="text-center text-xs text-siram-muted mt-6">
          © {new Date().getFullYear()} Siram. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
