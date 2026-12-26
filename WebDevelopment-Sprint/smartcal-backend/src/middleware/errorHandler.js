export function errorHandler(err, req, res, next) {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "Image must be 2 MB or smaller" });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in the request body" });
  }
  // Postgres: invalid date value
  if (err.code === "22007" || err.code === "22008") {
    return res.status(400).json({ message: "Invalid date" });
  }
  const status = err.status || 500;
  console.error(err);
  res.status(status).json({
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}