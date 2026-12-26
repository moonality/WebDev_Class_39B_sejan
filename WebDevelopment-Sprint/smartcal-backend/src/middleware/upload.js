import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { AppError } from "../utils/AppError.js";

const dir = path.join(process.cwd(), "uploads", "avatars");
fs.mkdirSync(dir, { recursive: true });
const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

// One profile picture per request (field name: "avatar"), up to 2 MB.
export const uploadAvatar = multer({
  storage: multer.diskStorage({
    destination: dir,
    filename: (req, file, cb) =>
      cb(null, `${req.user.id}-${crypto.randomUUID()}${EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    EXT[file.mimetype]
      ? cb(null, true)
      : cb(new AppError("Only JPG, PNG or WebP images are allowed", 400)),
}).single("avatar");
