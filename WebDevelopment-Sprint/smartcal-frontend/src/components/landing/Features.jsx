import Container from "../layout/container";
import FeatureCard from "./FeatureCard";
const features = [
  {
    title: "Smart scanner",
    description: "Scan groceries, barcodes or receipts and skip the manual typing.",
  },
  {
    title: "Expiry tracking",
    description: "Shelf life is set for you and colour coded so nothing is forgotten.",
  },
  {
    title: "Smart alerts",
    description: "Get reminded before food goes bad, with a recipe to save it.",
  },
  {
    title: "Waste-saving recipes",
    description: "Recipes ranked to use the ingredients that are about to expire.",
  },
  {
    title: "Dietary preferences",
    description: "Vegan, gluten-free, halal and more, so every suggestion fits you.",
  },
  {
    title: "Savings and impact",
    description: "See the money saved and the CO2 avoided by cooking what you have.",
  },
];
const icons = ["📷", "⏳", "🔔", "🍳", "🥗", "🌍"];
export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your kitchen needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One app for the whole fridge, freezer and pantry, built to work well on a
          phone first.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={icons[index]}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
