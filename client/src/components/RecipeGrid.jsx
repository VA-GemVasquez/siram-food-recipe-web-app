import RecipeCard from './RecipeCard';
import Reveal from './Reveal';

export default function RecipeGrid({ recipes }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 content-fade-in">
      {recipes.map((recipe, idx) => (
        <Reveal key={recipe.id} delay={(idx % 3) * 60}>
          <RecipeCard recipe={recipe} />
        </Reveal>
      ))}
    </div>
  );
}
