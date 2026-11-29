import { NavLink } from 'react-router-dom';
import { Home, BookOpen, LayoutGrid } from 'lucide-react';

const tabs = [
  { to: '/',           label: 'Home',       icon: Home,       end: true  },
  { to: '/recipes',    label: 'Recipes',    icon: BookOpen,   end: false },
  { to: '/categories', label: 'Categories', icon: LayoutGrid, end: false },
];

export default function BottomNav() {
  return (
    <nav
      className="
        md:hidden fixed bottom-0 inset-x-0 z-50
        bg-soft-white border-t border-cream-300
        pb-[env(safe-area-inset-bottom)]
      "
      style={{ boxShadow: '0 -4px 16px rgba(57, 40, 32, 0.08)' }}
    >
      <div className="grid grid-cols-3">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 min-h-[52px] py-2
               active:scale-95 transition-transform select-none
               ${isActive ? 'text-chili' : 'text-brown-700'}`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center w-10 h-6 rounded-full transition-colors ${
                    isActive ? 'bg-chili-50' : ''
                  }`}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                </span>
                <span className="text-[11px] font-medium leading-none">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
