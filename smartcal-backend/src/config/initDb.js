import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable, addAvatarColumn } from "../models/userModel.js";
import { createCatalogTable } from "../models/catalogModel.js";
import { createInventoryTables } from "../models/inventoryModel.js";
import { createRecipeTables } from "../models/recipeModel.js";
import { seedCatalog, seedRecipes } from "./seed.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await addAvatarColumn();
  await createCatalogTable();
  await createInventoryTables();
  await createRecipeTables();
  await seedCatalog();
  await seedRecipes();
}