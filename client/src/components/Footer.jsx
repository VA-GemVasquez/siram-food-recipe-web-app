import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-siram-text">Siram</span>
            <span className="text-siram-muted text-sm ml-2">— Recipe Collection</span>
          </div>

          <nav className="flex items-center gap-5 text-sm text-siram-muted">
            <Link to="/"           className="hover:text-primary transition-colors">Home</Link>
            <Link to="/recipes"    className="hover:text-primary transition-colors">Recipes</Link>
            <Link to="/categories" className="hover:text-primary transition-colors">Categories</Link>
            <Link to="/recipes/add" className="hover:text-primary transition-colors">Add Recipe</Link>
          </nav>
        </div>
        <p className="text-xs text-siram-muted mt-5 border-t border-stone-100 pt-4">
          © {new Date().getFullYear()} Siram. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
