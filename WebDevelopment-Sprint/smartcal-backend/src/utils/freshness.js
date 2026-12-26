export const NEAR_EXPIRY_DAYS = 3;

// Red = 1 day left, Yellow = 2-4 days, Green = more than 4 days.
export function getFreshness(daysLeft) {
  if (daysLeft <= 0) return "expired";
  if (daysLeft <= 1) return "red";
  if (daysLeft <= 4) return "yellow";
  return "green";
}

export function withFreshness(item) {
  return { ...item, freshness: getFreshness(item.days_left) };
}
