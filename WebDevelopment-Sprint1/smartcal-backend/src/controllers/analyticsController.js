import { getUsageTotals } from "../models/inventoryModel.js";

const round = (n) => Math.round(n * 100) / 100;

// "Rescued" = food that was used while it was near expiry. All figures are estimates.
export async function getAnalytics(req, res) {
  const rows = await getUsageTotals(req.user.id);
  const sum = (filter, key) =>
    rows.filter(filter).reduce((total, row) => total + row[key], 0);

  const rescued = (r) => r.action === "consumed" && r.was_near_expiry;
  const consumed = (r) => r.action === "consumed";
  const discarded = (r) => r.action === "discarded";

  res.json({
    rescued: {
      kg: round(sum(rescued, "kg")),
      money_saved: round(sum(rescued, "cost")),
      co2e_avoided_kg: round(sum(rescued, "co2e")),
    },
    consumed: {
      kg: round(sum(consumed, "kg")),
      value: round(sum(consumed, "cost")),
    },
    wasted: {
      kg: round(sum(discarded, "kg")),
      money_lost: round(sum(discarded, "cost")),
      co2e_kg: round(sum(discarded, "co2e")),
    },
  });
}
