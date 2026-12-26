import { Router } from "express";
import { getProfile, updateProfile, setAvatar, removeAvatar } from "../controllers/profileController.js";
import { requireAuth } from "../middleware/auth.js";
import { uploadAvatar } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth);

router.get("/", getProfile);
router.patch("/", updateProfile);
router.post("/avatar", uploadAvatar, setAvatar);
router.delete("/avatar", removeAvatar);

export default router;
