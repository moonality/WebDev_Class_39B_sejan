import { Router } from "express";
import {
  getItems,
  getExpiring,
  getItem,
  addItem,
  addItemsBulk,
  editItem,
  consumeItem,
  discardItem,
  removeItem,
} from "../controllers/inventoryController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", getItems);
router.get("/expiring", getExpiring);
router.get("/:id", getItem);

router.post("/", addItem);
router.post("/bulk", addItemsBulk);
router.patch("/:id", editItem);
router.post("/:id/consume", consumeItem);
router.post("/:id/discard", discardItem);

router.delete("/:id", removeItem);

export default router;
