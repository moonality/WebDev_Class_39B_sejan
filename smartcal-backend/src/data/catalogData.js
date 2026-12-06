// Master ingredient dictionary. Shelf life is in days per storage zone.
// Countertop items use the pantry shelf life.
// Cost (USD per unit), grams per unit and CO2e (kg per kg of food) are rough estimates.
export const catalogData = [
  { name: "Spinach", category: "Leafy greens", unit: "g", grams: 1, cost: 0.012, co2e: 2.0, shelf: { pantry: 1, fridge: 5, freezer: 240 } },
  { name: "Eggs", category: "Dairy & eggs", unit: "egg", grams: 60, cost: 0.35, co2e: 4.5, shelf: { pantry: 14, fridge: 35, freezer: 180 } },
  { name: "Tomatoes", category: "Vegetables", unit: "whole", grams: 120, cost: 0.5, co2e: 1.4, shelf: { pantry: 5, fridge: 10, freezer: 180 } },
  { name: "Greek yogurt", category: "Dairy & eggs", unit: "g", grams: 1, cost: 0.008, co2e: 2.2, shelf: { pantry: 0, fridge: 14, freezer: 60 } },
  { name: "Onion", category: "Vegetables", unit: "whole", grams: 150, cost: 0.4, co2e: 0.5, shelf: { pantry: 30, fridge: 60, freezer: 240 } },
  { name: "Bell pepper", category: "Vegetables", unit: "whole", grams: 160, cost: 0.8, co2e: 1.0, shelf: { pantry: 4, fridge: 10, freezer: 240 } },
  { name: "Cucumber", category: "Vegetables", unit: "whole", grams: 300, cost: 0.7, co2e: 0.9, shelf: { pantry: 3, fridge: 7, freezer: 30 } },
  { name: "Milk", category: "Dairy & eggs", unit: "ml", grams: 1.03, cost: 0.0012, co2e: 1.3, shelf: { pantry: 0, fridge: 7, freezer: 90 } },
  { name: "Chickpeas", category: "Pantry staples", unit: "g", grams: 1, cost: 0.004, co2e: 0.8, shelf: { pantry: 730, fridge: 4, freezer: 180 } },
  { name: "Rice", category: "Pantry staples", unit: "g", grams: 1, cost: 0.003, co2e: 1.2, shelf: { pantry: 365, fridge: 5, freezer: 180 } },
  { name: "Olive oil", category: "Pantry staples", unit: "ml", grams: 0.92, cost: 0.012, co2e: 3.0, shelf: { pantry: 540, fridge: 540, freezer: 540 } },
];
