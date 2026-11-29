import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brown text-cream border-t border-brown-700 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-cream">Siram</span>
            <span className="text-cream-200 text-sm ml-2">— Recipe Collection</span>
          </div>

          <nav className="flex items-center gap-5 text-sm text-cream-200">
            <Link to="/"           className="hover:text-orange-400 transition-colors">Home</Link>
            <Link to="/recipes"    className="hover:text-orange-400 transition-colors">Recipes</Link>
            <Link to="/categories" className="hover:text-orange-400 transition-colors">Categories</Link>
            <Link to="/recipes/add" className="hover:text-orange-400 transition-colors">Add Recipe</Link>
          </nav>
        </div>
        <p className="text-xs text-cream-200 mt-5 border-t border-brown-700 pt-4">
          © {new Date().getFullYear()} Siram. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
