import { listCatalog } from "../models/catalogModel.js";

export async function getCatalog(req, res) {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  res.json(await listCatalog(search));
}
