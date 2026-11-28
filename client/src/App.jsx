import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar    from './components/Navbar';
import Footer    from './components/Footer';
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
    <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-5 py-3 rounded-xl shadow-xl bg-green-500 text-white text-sm font-medium animate-[fadeIn_0.3s_ease-out]">
      ✓ {toast}
    </div>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <ToastNotification />
      <main className="flex-1">
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/recipes"           element={<Recipes />} />
          <Route path="/recipes/add"       element={<AddRecipe />} />
          <Route path="/recipes/:id"       element={<RecipeDetails />} />
          <Route path="/recipes/:id/edit"  element={<EditRecipe />} />
          <Route path="/categories"        element={<Categories />} />
          <Route path="*"                  element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
