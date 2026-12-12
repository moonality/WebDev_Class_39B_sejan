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
