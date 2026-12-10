import { Router } from "express";
import {
  getSuggestions,
  getRecipe,
  getSaved,
  save,
  unsave,
  cook,
} from "../controllers/recipeController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/suggestions", getSuggestions);
router.get("/saved", getSaved);
router.get("/:id", getRecipe);

router.post("/:id/save", save);
router.post("/:id/cook", cook);
router.delete("/:id/save", unsave);

export default router;
