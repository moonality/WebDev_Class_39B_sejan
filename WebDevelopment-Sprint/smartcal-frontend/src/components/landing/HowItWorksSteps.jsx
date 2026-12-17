import FeatureCard from "./FeatureCard";
const steps = [
  {
    title: "Add",
    description:
      "Add what you buy, or send in scanned items. SmartCal fills in the expiry date from the ingredient and where you store it.",
  },
  {
    title: "Track",
    description:
      "See your pantry colour coded: green is fine, yellow is coming up, red means use it now.",
  },
  {
    title: "Cook",
    description:
      "Get recipes ranked to use the ingredients that expire first, matched to your dietary preferences.",
  },
  {
    title: "Save",
    description:
      "Cooking or using food updates your pantry and your impact: food rescued, money saved and CO2 avoided.",
  },
];
export default function HowItWorksSteps() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <FeatureCard
          key={step.title}
          number={index + 1}
          title={step.title}
          description={step.description}
        />
      ))}
    </div>
  );
}
