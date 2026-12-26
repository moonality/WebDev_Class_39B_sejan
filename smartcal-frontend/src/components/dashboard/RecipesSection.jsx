import Card from "../ui/Card";
import Button from "../ui/Button";

export default function RecipesSection({ recipes, onCook }) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">What&apos;s cooking?</h2>
      <p className="mt-1 text-sm text-slate-600">
        Ranked to use up the ingredients that expire first.
      </p>
      {recipes.length === 0 ? (
        <p className="mt-3 text-slate-600">
          No matches yet. Add more ingredients or change your dietary preferences.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {recipes.map((recipe) => (
            <li key={recipe.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{recipe.title}</h3>
                  <p className="text-sm text-slate-600">
                    {recipe.prep_time_mins} min &middot; {recipe.calories} kcal &middot;{" "}
                    {recipe.ingredients_in_pantry} ingredients in your pantry
                  </p>
                  {recipe.uses_expiring.length > 0 && (
                    <p className="mt-1 text-sm font-medium text-brand-700">
                      Uses expiring: {recipe.uses_expiring.join(", ")}
                    </p>
                  )}
                  {recipe.missing.length > 0 && (
                    <p className="mt-1 text-sm text-amber-700">
                      Missing: {recipe.missing.map((m) => `${m.name} (${m.needed} ${m.unit})`).join(", ")}
                    </p>
                  )}
                </div>
                <Button
                  className="sm:min-w-32"
                  disabled={recipe.missing.length > 0}
                  onClick={() => onCook(recipe)}
                >
                  Cook this
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
