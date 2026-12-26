import { addIngredient, removeIngredient } from "../controllers/adminController.js";
import { Router } from "express";
import {
  getCatalog,
  getStats,
  getUsers,
  updateCatalog,
  updateRole,
} from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireAdmin);
router.get("/users", getUsers);
router.patch("/users/:id/role", updateRole);
router.get("/stats", getStats);
router.get("/catalog", getCatalog);
router.patch("/catalog/:id", updateCatalog);

router.post("/catalog", addIngredient);
router.delete("/catalog/:id", removeIngredient);

export default router;
