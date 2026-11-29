import { NavLink, useNavigate } from 'react-router-dom';
import { Home, BookOpen, LayoutGrid, Plus } from 'lucide-react';

const tabs = [
  { to: '/',           label: 'Home',       icon: Home,       end: true  },
  { to: '/recipes',    label: 'Recipes',    icon: BookOpen,   end: false },
  { to: '/categories', label: 'Categories', icon: LayoutGrid, end: false },
];

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <nav
      className="
        md:hidden fixed bottom-0 inset-x-0 z-50
        bg-soft-white border-t border-cream-300
        pb-[env(safe-area-inset-bottom)]
      "
      style={{ boxShadow: '0 -4px 16px rgba(57, 40, 32, 0.08)' }}
    >
      <div className="flex items-stretch">
        {/* Left tabs */}
        {tabs.slice(0, 2).map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[52px] py-2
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

        {/* Centre Add button */}
        <div className="flex-1 flex items-center justify-center py-2">
          <button
            onClick={() => navigate('/recipes/add')}
            aria-label="Add Recipe"
            className="
              flex flex-col items-center justify-center gap-0.5 min-h-[52px] w-full
              active:scale-95 transition-transform select-none text-brown-700
            "
          >
            <span className="flex items-center justify-center w-10 h-6 rounded-full">
              <Plus size={20} strokeWidth={1.8} />
            </span>
            <span className="text-[11px] font-medium leading-none">Add</span>
          </button>
        </div>

        {/* Right tabs */}
        {tabs.slice(2).map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[52px] py-2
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
