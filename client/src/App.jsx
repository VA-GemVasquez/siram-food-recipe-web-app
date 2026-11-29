import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar        from './components/Navbar';
import BottomNav     from './components/BottomNav';
import Footer        from './components/Footer';
import Preloader     from './components/Preloader';
import Home          from './pages/Home';
import Recipes       from './pages/Recipes';
import RecipeDetails from './pages/RecipeDetails';
import AddRecipe     from './pages/AddRecipe';
import EditRecipe    from './pages/EditRecipe';
import Categories    from './pages/Categories';
import NotFound      from './pages/NotFound';

// Global toast consumer – reads from location state
function ToastNotification() {
  const location = useLocation();
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      window.history.replaceState({}, '');
      const t = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(t);
    }
  }, [location]);

  if (!toast) return null;
  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-5 py-3 rounded border border-leaf bg-leaf-50 text-leaf text-sm font-medium shadow-warm-md">
      ✓ {toast}
    </div>
  );
}

function PageRoutes({ location }) {
  return (
    <Routes location={location}>
      <Route path="/"                  element={<Home />} />
      <Route path="/recipes"           element={<Recipes />} />
      <Route path="/recipes/add"       element={<AddRecipe />} />
      <Route path="/recipes/:id"       element={<RecipeDetails />} />
      <Route path="/recipes/:id/edit"  element={<EditRecipe />} />
      <Route path="/categories"        element={<Categories />} />
      <Route path="*"                  element={<NotFound />} />
    </Routes>
  );
}

function AppLayout() {
  const location = useLocation();

  const [layers, setLayers] = useState([
    { key: location.pathname, location, role: 'idle' },
  ]);

  useEffect(() => {
    setLayers((prev) => {
      const current = prev[prev.length - 1];
      if (current.location.pathname === location.pathname) {
        // Same pathname (query update only): update in place, no transition
        return [...prev.slice(0, -1), { ...current, location }];
      }
      const outgoing = { ...current, role: 'exiting' };
      const incoming = {
        key: `${location.pathname}-${location.key || Date.now()}`,
        location,
        role: 'entering',
      };
      return [outgoing, incoming];
    });
  }, [location]);

  useEffect(() => {
    if (layers.length <= 1) return;
    window.scrollTo(0, 0);
    // Wait for the full fade-in (150ms out + 300ms in) before collapsing
    const timer = setTimeout(() => {
      setLayers((prev) => {
        const latest = prev[prev.length - 1];
        return [{ ...latest, role: 'idle' }];
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [layers]);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <ToastNotification />
      <main className="flex-1 relative pb-20 md:pb-0">
        {layers.map((layer) => {
          let animClass = '';
          if (layer.role === 'entering') animClass = 'page-fade-in';
          else if (layer.role === 'exiting') animClass = 'page-fade-out';

          const positionClass =
            layer.role === 'exiting'
              ? 'absolute inset-0 w-full bg-cream pointer-events-none'
              : 'relative w-full bg-cream';

          return (
            <div
              key={layer.key}
              className={`${positionClass} ${animClass}`}
              aria-hidden={layer.role === 'exiting' || undefined}
            >
              <PageRoutes location={layer.location} />
            </div>
          );
        })}
      </main>
      <div className="hidden md:block"><Footer /></div>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <AppLayout />
    </BrowserRouter>
  );
}
