import { Router } from "express";
import {
  register,
  login,
  logout,
  me,
  updatePreferences,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.put("/preferences", requireAuth, updatePreferences);

export default router;
