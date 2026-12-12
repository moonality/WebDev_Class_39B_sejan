const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const STORAGE_LOCATIONS = ["pantry", "fridge", "freezer", "countertop"];
export const DIETARY_FLAGS = [
  "vegan", "vegetarian", "gluten-free", "dairy-free",
  "nut-free", "halal", "kosher", "low-carb",
];

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  if (!EMAIL_REGEX.test(email.trim())) return "Email is not valid";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 72) return "Password must be at most 72 characters";
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}

export function validatePreferences(body) {
  const flags = body?.dietary_flags;
  if (!Array.isArray(flags)) return "dietary_flags must be an array";
  const bad = flags.find((f) => !DIETARY_FLAGS.includes(f));
  if (bad !== undefined) {
    return `Unknown dietary flag. Allowed: ${DIETARY_FLAGS.join(", ")}`;
  }
  return null;
}

function validDate(value) {
  return typeof value === "string" && DATE_REGEX.test(value) && !Number.isNaN(Date.parse(value));
}

function validQuantity(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 && value <= 100000;
}

// Used for a new inventory item. The item is identified by catalogId or by name (scanner output).
export function validateItem(body) {
  const { catalogId, name, quantity, storageLocation, purchaseDate, expirationDate, customLabel } =
    body ?? {};
  if (!Number.isInteger(catalogId) && (typeof name !== "string" || !name.trim())) {
    return "catalogId or name is required";
  }
  if (!validQuantity(quantity)) return "Quantity must be a positive number";
  if (!STORAGE_LOCATIONS.includes(storageLocation)) {
    return `storageLocation must be one of: ${STORAGE_LOCATIONS.join(", ")}`;
  }
  if (purchaseDate !== undefined && !validDate(purchaseDate)) {
    return "purchaseDate must look like YYYY-MM-DD";
  }
  if (expirationDate !== undefined && !validDate(expirationDate)) {
    return "expirationDate must look like YYYY-MM-DD";
  }
  if (customLabel !== undefined && (typeof customLabel !== "string" || customLabel.length > 100)) {
    return "customLabel must be text up to 100 characters";
  }
  return null;
}

export function validateItemUpdate(body) {
  const { quantity, storageLocation, expirationDate, customLabel } = body ?? {};
  const keys = [quantity, storageLocation, expirationDate, customLabel];
  if (keys.every((k) => k === undefined)) return "Nothing to update";
  if (quantity !== undefined && !validQuantity(quantity)) return "Quantity must be a positive number";
  if (storageLocation !== undefined && !STORAGE_LOCATIONS.includes(storageLocation)) {
    return `storageLocation must be one of: ${STORAGE_LOCATIONS.join(", ")}`;
  }
  if (expirationDate !== undefined && !validDate(expirationDate)) {
    return "expirationDate must look like YYYY-MM-DD";
  }
  if (customLabel !== undefined && (typeof customLabel !== "string" || customLabel.length > 100)) {
    return "customLabel must be text up to 100 characters";
  }
  return null;
}

export function validateAmount(body) {
  const amount = body?.amount;
  if (amount !== undefined && !validQuantity(amount)) return "Amount must be a positive number";
  return null;
}

export function validateRating(body) {
  const rating = body?.rating;
  if (rating !== undefined && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
    return "Rating must be a whole number from 1 to 5";
  }
  return null;
}

export function validateRole(role) {
  if (!["user", "admin"].includes(role)) {
    return "role must be either user or admin";
  }
  return null;
}

export function validateCatalogUpdate(body) {
  const fields = ["shelf_pantry", "shelf_fridge", "shelf_freezer"];
  if (fields.every((field) => body?.[field] === undefined)) {
    return "Nothing to update";
  }
  for (const field of fields) {
    const value = body?.[field];
    if (
      value !== undefined &&
      (!Number.isInteger(value) || value < 0 || value > 3650)
    ) {
      return `${field} must be a whole number from 0 to 3650`;
    }
  }
  return null;
}
