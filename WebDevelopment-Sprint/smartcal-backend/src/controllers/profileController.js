import fs from "fs/promises";
import path from "path";
import { AppError } from "../utils/AppError.js";
import { updateName, updateAvatar } from "../models/userModel.js";

function removeFile(url) {
  if (!url) return Promise.resolve();
  return fs.unlink(path.join(process.cwd(), url)).catch(() => {});
}

export function getProfile(req, res) {
  res.json({ user: req.user });
}

export async function updateProfile(req, res) {
  const name = req.body?.name;
  if (typeof name !== "string" || name.trim().length < 2) {
    throw new AppError("Name must be at least 2 characters", 400);
  }
  res.json({ message: "Profile updated", user: await updateName(req.user.id, name.trim()) });
}

export async function setAvatar(req, res) {
  if (!req.file) throw new AppError("Choose an image to upload", 400);
  await removeFile(req.user.avatar_url);
  const user = await updateAvatar(req.user.id, `/uploads/avatars/${req.file.filename}`);
  res.json({ message: "Profile picture saved", user });
}

// Users must keep a picture; only admins may remove theirs.
export async function removeAvatar(req, res) {
  if (req.user.role !== "admin") {
    throw new AppError("A profile picture is required for user accounts", 403);
  }
  await removeFile(req.user.avatar_url);
  res.json({ message: "Profile picture removed", user: await updateAvatar(req.user.id, null) });
}
