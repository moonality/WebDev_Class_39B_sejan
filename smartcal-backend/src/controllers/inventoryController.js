import { withTransaction } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import {
  validateItem,
  validateItemUpdate,
  validateAmount,
  STORAGE_LOCATIONS,
} from "../utils/validator.js";
import { withFreshness } from "../utils/freshness.js";
import {
  listItems,
  findItem,
  createItem,
  updateItem,
  deleteItem,
  reduceItem,
} from "../models/inventoryModel.js";

const STATUSES = ["active", "consumed", "discarded"];

function parseId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid id", 400);
  return id;
}

export async function getItems(req, res) {
  const { status = "active", storage } = req.query;
  if (!STATUSES.includes(status)) {
    throw new AppError(`status must be one of: ${STATUSES.join(", ")}`, 400);
  }
  if (storage && !STORAGE_LOCATIONS.includes(storage)) {
    throw new AppError(`storage must be one of: ${STORAGE_LOCATIONS.join(", ")}`, 400);
  }
  const items = await listItems(req.user.id, { status, storage });
  res.json(items.map(withFreshness));
}

// Items due soon (and already expired). The mobile app uses this to schedule local notifications.
export async function getExpiring(req, res) {
  const days = req.query.days === undefined ? 3 : Number(req.query.days);
  if (!Number.isInteger(days) || days < 0 || days > 30) {
    throw new AppError("days must be a whole number from 0 to 30", 400);
  }
  const items = await listItems(req.user.id, { maxDays: days });
  res.json({ days, count: items.length, items: items.map(withFreshness) });
}

export async function getItem(req, res) {
  const item = await findItem(req.user.id, parseId(req));
  if (!item) throw new AppError("Item not found", 404);
  res.json(withFreshness(item));
}

export async function addItem(req, res) {
  const error = validateItem(req.body);
  if (error) throw new AppError(error, 400);

  const id = await createItem(req.user.id, req.body);
  if (!id) throw new AppError("Ingredient not found in the catalog", 404);

  const item = await findItem(req.user.id, id);
  res.status(201).json(withFreshness(item));
}

// Accepts the list of items detected by the scanner and saves them in one go.
export async function addItemsBulk(req, res) {
  const list = req.body?.items;
  if (!Array.isArray(list) || list.length === 0 || list.length > 50) {
    throw new AppError("items must be an array of 1 to 50 entries", 400);
  }
  list.forEach((entry, index) => {
    const error = validateItem(entry);
    if (error) throw new AppError(`Item ${index + 1}: ${error}`, 400);
  });

  const ids = await withTransaction(async (client) => {
    const created = [];
    for (const [index, entry] of list.entries()) {
      const id = await createItem(req.user.id, entry, client);
      if (!id) {
        throw new AppError(`Item ${index + 1}: ingredient not found in the catalog`, 404);
      }
      created.push(id);
    }
    return created;
  });

  const items = await Promise.all(ids.map((id) => findItem(req.user.id, id)));
  res.status(201).json({ message: `${items.length} items added`, items: items.map(withFreshness) });
}

export async function editItem(req, res) {
  const id = parseId(req);
  const error = validateItemUpdate(req.body);
  if (error) throw new AppError(error, 400);

  const updated = await updateItem(req.user.id, id, req.body);
  if (!updated) throw new AppError("Active item not found", 404);

  res.json(withFreshness(await findItem(req.user.id, id)));
}

async function reduce(req, res, action, message) {
  const id = parseId(req);
  const error = validateAmount(req.body);
  if (error) throw new AppError(error, 400);

  const done = await withTransaction((client) =>
    reduceItem(client, req.user.id, id, req.body?.amount, action),
  );
  if (!done) throw new AppError("Active item not found", 404);

  res.json({ message, item: withFreshness(await findItem(req.user.id, id)) });
}

export function consumeItem(req, res) {
  return reduce(req, res, "consumed", "Item marked as used");
}

export function discardItem(req, res) {
  return reduce(req, res, "discarded", "Item marked as thrown away");
}

export async function removeItem(req, res) {
  const removed = await deleteItem(req.user.id, parseId(req));
  if (!removed) throw new AppError("Item not found", 404);
  res.json({ message: "Item deleted" });
}
