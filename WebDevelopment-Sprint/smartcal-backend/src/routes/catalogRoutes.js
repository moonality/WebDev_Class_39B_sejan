import { Router } from "express";
import { getCatalog } from "../controllers/catalogController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, getCatalog);

export default router;
