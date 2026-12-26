import { createIngredient, deleteIngredient } from "../models/catalogModel.js";
import { AppError } from "../utils/AppError.js";
import {
  validateCatalogUpdate,
  validateRole,
} from "../utils/validator.js";
import {
  getAdminStats,
  listAdminCatalog,
  listUsers,
  setUserRole,
  updateCatalogShelfLife,
} from "../models/adminModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid id", 400);
  }
  return id;
}

export async function getUsers(req, res) {
  const role = req.query.role;
  if (role !== undefined) {
    const error = validateRole(role);
    if (error) throw new AppError(error, 400);
  }
  res.json(await listUsers(role));
}

export async function updateRole(req, res) {
  const error = validateRole(req.body?.role);
  if (error) throw new AppError(error, 400);

  const id = parseId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("You cannot change your own role", 400);
  }

  const user = await setUserRole(id, req.body.role);
  if (!user) throw new AppError("User not found", 404);
  res.json({ user });
}

export async function getStats(req, res) {
  res.json(await getAdminStats());
}

export async function getCatalog(req, res) {
  res.json(await listAdminCatalog());
}

export async function updateCatalog(req, res) {
  const error = validateCatalogUpdate(req.body);
  if (error) throw new AppError(error, 400);

  const catalog = await updateCatalogShelfLife(
    parseId(req.params.id),
    req.body,
  );
  if (!catalog) throw new AppError("Catalog ingredient not found", 404);
  res.json({ catalog });
}

export async function addIngredient(req, res) {
  const b = req.body ?? {};
  const text = (v) => typeof v === "string" && v.trim().length >= 2;
  const num = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
  const days = (v) => Number.isInteger(v) && v >= 0 && v <= 3650;
  if (!text(b.name) || !text(b.category) || !text(b.default_unit)) {
    throw new AppError("Name, category and unit are required", 400);
  }
  if (!(b.grams_per_unit > 0) || !num(b.avg_cost_per_unit) || !num(b.co2e_per_kg)) {
    throw new AppError("Grams per unit must be above 0, cost and CO2e cannot be negative", 400);
  }
  if (![b.shelf_pantry, b.shelf_fridge, b.shelf_freezer].every(days)) {
    throw new AppError("Shelf life must be whole days from 0 to 3650", 400);
  }
  try {
    const item = await createIngredient({ ...b, name: b.name.trim(), category: b.category.trim(), default_unit: b.default_unit.trim() });
    res.status(201).json({ message: "Ingredient added", item });
  } catch (error) {
    if (error.code === "23505") throw new AppError("That ingredient already exists", 409);
    throw error;
  }
}

export async function removeIngredient(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid id", 400);
  try {
    if (!(await deleteIngredient(id))) throw new AppError("Ingredient not found", 404);
  } catch (error) {
    if (error.code === "23503") {
      throw new AppError("This ingredient is used by pantry items or recipes and cannot be deleted", 409);
    }
    throw error;
  }
  res.json({ message: "Ingredient deleted" });
}
