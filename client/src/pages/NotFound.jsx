import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-start justify-center px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <p className="text-xs font-medium text-primary uppercase tracking-widest mb-4">404</p>
      <h1 className="font-display text-5xl sm:text-6xl font-bold text-siram-text mb-3">
        Page Not Found
      </h1>
      <p className="text-siram-muted max-w-md mb-8 text-base leading-relaxed">
        Looks like this page went missing — maybe it was eaten! Let's get you back to something delicious.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/" className="btn-primary text-sm">
          <Home size={15} />
          Go Home
        </Link>
        <Link to="/recipes" className="btn-secondary text-sm">
          Browse Recipes
        </Link>
      </div>
    </div>
  );
}
