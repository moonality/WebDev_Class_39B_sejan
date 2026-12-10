import { withTransaction } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { validateRating } from "../utils/validator.js";
import { suggestRecipes, buildStock } from "../utils/recipeMatcher.js";
import { listItems, consumeByCatalog } from "../models/inventoryModel.js";
import {
  listRecipes,
  findRecipe,
  saveRecipe,
  unsaveRecipe,
  listSaved,
} from "../models/recipeModel.js";

function parseId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid id", 400);
  return id;
}

export async function getSuggestions(req, res) {
  const maxMissing = req.query.maxMissing === undefined ? 2 : Number(req.query.maxMissing);
  const maxTime = req.query.maxTime === undefined ? undefined : Number(req.query.maxTime);
  if (!Number.isInteger(maxMissing) || maxMissing < 0 || maxMissing > 10) {
    throw new AppError("maxMissing must be a whole number from 0 to 10", 400);
  }
  if (maxTime !== undefined && (!Number.isInteger(maxTime) || maxTime <= 0)) {
    throw new AppError("maxTime must be a positive whole number (minutes)", 400);
  }

  const [recipes, items] = await Promise.all([listRecipes(), listItems(req.user.id)]);
  const suggestions = suggestRecipes(recipes, items, req.user.dietary_flags, {
    maxMissing,
    maxTime,
  });
  res.json(suggestions);
}

export async function getRecipe(req, res) {
  const recipe = await findRecipe(parseId(req));
  if (!recipe) throw new AppError("Recipe not found", 404);
  res.json(recipe);
}

export async function getSaved(req, res) {
  res.json(await listSaved(req.user.id));
}

export async function save(req, res) {
  const id = parseId(req);
  const error = validateRating(req.body);
  if (error) throw new AppError(error, 400);

  const recipe = await findRecipe(id);
  if (!recipe) throw new AppError("Recipe not found", 404);

  const saved = await saveRecipe(req.user.id, id, req.body?.rating);
  res.status(201).json({ message: "Recipe saved", saved });
}

export async function unsave(req, res) {
  const removed = await unsaveRecipe(req.user.id, parseId(req));
  if (!removed) throw new AppError("Recipe was not saved", 404);
  res.json({ message: "Recipe removed from saved" });
}

// Marks a recipe as cooked: takes the ingredients out of the pantry (earliest expiry first).
export async function cook(req, res) {
  const recipe = await findRecipe(parseId(req));
  if (!recipe) throw new AppError("Recipe not found", 404);

  const stock = buildStock(await listItems(req.user.id));
  const missing = recipe.ingredients
    .filter((ing) => (stock.get(ing.catalog_id)?.total ?? 0) < ing.required_quantity)
    .map((ing) => ing.name);
  if (missing.length > 0) {
    throw new AppError(`Not enough in your pantry: ${missing.join(", ")}`, 400);
  }

  await withTransaction(async (client) => {
    for (const ing of recipe.ingredients) {
      await consumeByCatalog(client, req.user.id, ing.catalog_id, ing.required_quantity);
    }
  });
  res.json({ message: `Cooked ${recipe.title}. Pantry updated.` });
}
