import { Link } from 'react-router-dom';
import { Home, UtensilsCrossed } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center page-enter">
      <div className="w-24 h-24 rounded-full bg-siram-light flex items-center justify-center mb-6">
        <UtensilsCrossed size={40} className="text-primary/50" />
      </div>
      <h1 className="font-display text-6xl font-bold text-primary mb-2">404</h1>
      <h2 className="text-2xl font-bold text-siram-text mb-3">Page Not Found</h2>
      <p className="text-siram-muted max-w-md mb-8">
        Looks like this page went missing — maybe it was eaten! Let's get you back to something delicious.
      </p>
      <div className="flex gap-3">
        <Link to="/" className="btn-primary">
          <Home size={16} />
          Go Home
        </Link>
        <Link to="/recipes" className="btn-secondary">
          Browse Recipes
        </Link>
      </div>
    </div>
  );
}
