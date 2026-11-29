import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, SortAsc } from 'lucide-react';
import useRecipes from '../hooks/useRecipes';
import { categoryService } from '../services/categoryService';
import RecipeGrid from '../components/RecipeGrid';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';

const SORT_OPTIONS = [
  { value: 'newest',  label: 'Newest First' },
  { value: 'oldest',  label: 'Oldest First' },
  { value: 'name_az', label: 'Name A–Z' },
  { value: 'name_za', label: 'Name Z–A' },
];

export default function Recipes() {
  const { recipes, pagination, loading, error, params, updateParams } = useRecipes();
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState('');

  // Fetch categories once
  useEffect(() => {
    categoryService.getAll()
      .then((r) => setCategories(r.data.data || []))
      .catch(() => {});
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      updateParams({ search: searchInput, page: 1 });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleCategoryChange = (val) => updateParams({ category: val, page: 1 });
  const handleSortChange     = (val) => updateParams({ sort: val, page: 1 });
  const handlePageChange     = (p)   => updateParams({ page: p });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-brown">Recipes</h1>
          <p className="text-brown-700 mt-1">Discover delicious Filipino and Bicolano dishes</p>
        </div>
        <Link to="/recipes/add" className="btn-primary self-start sm:self-auto">
          <PlusCircle size={17} />
          Add Recipe
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <SearchBar
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search recipes by name…"
          />
        </div>
        <div className="sm:w-52">
          <CategoryFilter
            categories={categories}
            value={params.category || ''}
            onChange={handleCategoryChange}
          />
        </div>
        <div className="sm:w-44 relative">
          <SortAsc size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500 pointer-events-none" />
          <select
            value={params.sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="input-field pl-9 pr-8 appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-brown-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Results count */}
      {!loading && pagination && (
        <p className="text-sm text-brown-700 mb-5">
          {pagination.total} recipe{pagination.total !== 1 ? 's' : ''} found
          {params.search ? ` for "${params.search}"` : ''}
        </p>
      )}

      {/* Content */}
      {loading ? (
        <Loading message="Fetching recipes…" />
      ) : error ? (
        <div className="bg-chili-50 border border-chili-400 rounded-md p-6 text-center my-8">
          <p className="text-chili-400 font-medium">{error}</p>
          <p className="text-brown-700 text-sm mt-1">Please check your connection and try again.</p>
        </div>
      ) : recipes.length === 0 ? (
        <EmptyState
          title="No recipes found"
          description={params.search ? `No results for "${params.search}". Try a different search.` : 'Be the first to add a recipe!'}
          action={
            <Link to="/recipes/add" className="btn-primary">
              <PlusCircle size={16} />
              Add a Recipe
            </Link>
          }
        />
      ) : (
        <>
          <RecipeGrid recipes={recipes} />
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
