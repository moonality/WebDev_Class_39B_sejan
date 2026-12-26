import { NEAR_EXPIRY_DAYS } from "./freshness.js";

// A vegan recipe also satisfies vegetarian and dairy-free.
function dietOk(userFlags, recipeTags) {
  const tags = new Set(recipeTags);
  if (tags.has("vegan")) {
    tags.add("vegetarian");
    tags.add("dairy-free");
  }
  return userFlags.every((flag) => tags.has(flag));
}

// Expiring ingredients score higher, missing ingredients cost points.
function weightFor(daysLeft) {
  if (daysLeft <= 1) return 3;
  if (daysLeft <= NEAR_EXPIRY_DAYS) return 2;
  return 1;
}

export function buildStock(items) {
  const stock = new Map();
  for (const item of items) {
    const entry = stock.get(item.catalog_id) ?? { total: 0, minDays: Infinity };
    entry.total += item.quantity;
    entry.minDays = Math.min(entry.minDays, item.days_left);
    stock.set(item.catalog_id, entry);
  }
  return stock;
}

export function suggestRecipes(recipes, items, userFlags, { maxMissing = 2, maxTime } = {}) {
  const stock = buildStock(items);
  const results = [];

  for (const recipe of recipes) {
    if (!dietOk(userFlags, recipe.diet_tags)) continue;
    if (maxTime && recipe.prep_time_mins > maxTime) continue;

    let score = 0;
    const missing = [];
    const usesExpiring = [];
    let matched = 0;

    for (const ing of recipe.ingredients) {
      const have = stock.get(ing.catalog_id);
      if (!have || have.total < ing.required_quantity) {
        missing.push({
          name: ing.name,
          needed: ing.required_quantity - (have?.total ?? 0),
          unit: ing.unit,
        });
      }
      if (have) {
        matched += 1;
        score += weightFor(have.minDays);
        if (have.minDays <= NEAR_EXPIRY_DAYS) usesExpiring.push(ing.name);
      }
    }

    if (matched === 0 || missing.length > maxMissing) continue;
    score -= missing.length * 2;

    results.push({
      id: recipe.id,
      title: recipe.title,
      prep_time_mins: recipe.prep_time_mins,
      calories: recipe.calories,
      diet_tags: recipe.diet_tags,
      score,
      uses_expiring: usesExpiring,
      ingredients_in_pantry: `${recipe.ingredients.length - missing.length} of ${recipe.ingredients.length}`,
      missing,
    });
  }

  return results.sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);
}
