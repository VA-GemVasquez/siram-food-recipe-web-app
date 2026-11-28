import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Search, Bookmark, Flame } from 'lucide-react';

export default function Home() {
  const features = [
    { icon: <Search size={22} className="text-primary" />, title: 'Discover Recipes', desc: 'Browse hundreds of Filipino and Bicolano dishes.' },
    { icon: <ChefHat size={22} className="text-primary" />, title: 'Step-by-Step', desc: 'Clear cooking instructions for every skill level.' },
    { icon: <Bookmark size={22} className="text-primary" />, title: 'Organize', desc: 'Categorize and manage your recipe collection.' },
    { icon: <Flame size={22} className="text-primary" />, title: 'Bicol Specials', desc: 'Celebrate the bold flavors of Bicol cuisine.' },
  ];

  return (
    <div className="page-enter">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        className="relative min-h-[520px] flex items-center justify-center text-center px-4 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #E76F51 0%, #F4A261 50%, #FDEEE6 100%)',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-10 -left-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />

        <div className="relative max-w-2xl mx-auto py-20">
          <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <Flame size={14} /> Filipino & Bicolano Cuisine
          </span>
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-white leading-tight mb-4">
            Siram
          </h1>
          <p className="text-xl text-white/90 font-medium mb-2">Recipe Collection</p>
          <p className="text-white/80 text-base max-w-lg mx-auto leading-relaxed mb-8">
            Discover, save, and organize your favorite Filipino recipes. From comforting classics
            to bold Bicolano flavors — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/recipes" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary font-bold rounded-xl hover:bg-siram-light transition-colors shadow-lg">
              Browse Recipes <ArrowRight size={18} />
            </Link>
            <Link to="/recipes/add" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/30">
              Add a Recipe
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold text-siram-text">Your Kitchen Companion</h2>
          <p className="text-siram-muted mt-2">Everything you need to manage your recipe collection</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card p-6 text-center hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-siram-light flex items-center justify-center mx-auto mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-siram-text mb-1">{f.title}</h3>
              <p className="text-siram-muted text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-siram-light py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-siram-text mb-3">
            Ready to cook something amazing?
          </h2>
          <p className="text-siram-muted mb-7">
            Start exploring Filipino recipes or share your own family favorites.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/recipes" className="btn-primary px-8 py-3.5 text-base">
              Explore Recipes <ArrowRight size={18} />
            </Link>
            <Link to="/recipes/add" className="btn-secondary px-8 py-3.5 text-base">
              Share a Recipe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
