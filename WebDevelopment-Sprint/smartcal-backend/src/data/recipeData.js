// Starter recipes. Ingredient names must match catalogData. Quantities use the catalog unit.
export const recipeData = [
  {
    title: "Spinach shakshuka",
    prepMins: 25,
    calories: 520,
    macros: { protein_g: 28, carbs_g: 22, fat_g: 36 },
    tags: ["vegetarian", "gluten-free", "dairy-free", "nut-free"],
    steps: [
      "Heat the olive oil and soften the sliced onion and pepper.",
      "Add chopped tomatoes and simmer for 10 minutes.",
      "Stir in the spinach until wilted.",
      "Make wells, crack in the eggs, cover and cook until set.",
    ],
    ingredients: [
      { name: "Spinach", qty: 200 }, { name: "Eggs", qty: 4 }, { name: "Tomatoes", qty: 4 },
      { name: "Onion", qty: 1 }, { name: "Bell pepper", qty: 1 }, { name: "Olive oil", qty: 15 },
    ],
  },
  {
    title: "Chickpea rice bowl",
    prepMins: 30,
    calories: 620,
    macros: { protein_g: 20, carbs_g: 95, fat_g: 16 },
    tags: ["vegan", "gluten-free", "dairy-free", "nut-free"],
    steps: [
      "Cook the rice and keep it warm.",
      "Pan-fry the chickpeas in olive oil until crisp.",
      "Wilt the spinach in the same pan.",
      "Serve everything over the rice.",
    ],
    ingredients: [
      { name: "Chickpeas", qty: 240 }, { name: "Rice", qty: 200 },
      { name: "Spinach", qty: 100 }, { name: "Olive oil", qty: 15 },
    ],
  },
  {
    title: "Cucumber yogurt bowl",
    prepMins: 10,
    calories: 180,
    macros: { protein_g: 15, carbs_g: 12, fat_g: 8 },
    tags: ["vegetarian", "gluten-free", "nut-free"],
    steps: [
      "Dice the cucumber.",
      "Fold it into the yogurt with the olive oil.",
      "Season and serve cold.",
    ],
    ingredients: [
      { name: "Greek yogurt", qty: 250 }, { name: "Cucumber", qty: 1 }, { name: "Olive oil", qty: 10 },
    ],
  },
];
