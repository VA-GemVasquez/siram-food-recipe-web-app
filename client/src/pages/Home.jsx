import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function Home() {
  const features = [
    { title: 'Discover Recipes',  desc: 'Browse Filipino and Bicolano dishes.' },
    { title: 'Step-by-Step',      desc: 'Clear instructions for every skill level.' },
    { title: 'Organize',          desc: 'Categorize and manage your collection.' },
    { title: 'Bicol Specials',    desc: 'Celebrate the bold flavors of Bicol cuisine.' },
  ];

  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="bg-cream px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-orange text-brown text-xs font-semibold px-2.5 py-1 rounded mb-4 uppercase tracking-widest">
            Filipino &amp; Bicolano Cuisine
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-brown leading-tight mb-4 max-w-xl">
            Siram<br />
            <span className="text-brown-700 font-normal text-3xl sm:text-4xl">Recipe Collection</span>
          </h1>
          <p className="text-brown-700 text-base leading-relaxed max-w-lg mb-8">
            Discover, save, and organize your favorite Filipino recipes. From comforting classics
            to bold Bicolano flavors — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/recipes" className="btn-primary text-sm px-6 py-3">
              Browse Recipes <ArrowRight size={16} />
            </Link>
            <Link to="/recipes/add" className="btn-secondary text-sm px-6 py-3">
              Add a Recipe
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section className="bg-cream-200 px-4 sm:px-6 py-14">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-brown mb-1">
            Your Kitchen Companion
          </h2>
          <p className="text-brown-700 text-sm mb-8">
            Everything you need to manage your recipe collection
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, idx) => (
              <Reveal key={f.title} delay={idx * 60}>
                <div className="bg-soft-white p-5 rounded-md shadow-warm h-full">
                  <h3 className="font-semibold text-brown mb-1">{f.title}</h3>
                  <p className="text-brown-700 text-sm">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-cream px-4 sm:px-6 py-14">
        <Reveal className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-brown mb-2">
            Ready to cook something amazing?
          </h2>
          <p className="text-brown-700 text-sm mb-6">
            Start exploring Filipino recipes or share your own family favorites.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/recipes" className="btn-primary text-sm px-6 py-3">
              Explore Recipes <ArrowRight size={16} />
            </Link>
            <Link to="/recipes/add" className="btn-secondary text-sm px-6 py-3">
              Share a Recipe
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
