import { Filter } from 'lucide-react';

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div className="relative">
      <Filter size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-siram-muted pointer-events-none" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field pl-9 pr-8 appearance-none cursor-pointer"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name} {cat.recipe_count > 0 ? `(${cat.recipe_count})` : ''}
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg className="w-4 h-4 text-siram-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
