import Container from "../layout/container";
import FeatureCard from "./FeatureCard";

const steps = [
  {
    title: "Add",
    description: "Scan your groceries or add items. Expiry dates are filled in for you.",
  },
  {
    title: "Track",
    description: "See what needs using soon, colour coded from green to red.",
  },
  {
    title: "Cook",
    description: "Pick a recipe built around what is about to go off.",
  },
  {
    title: "Save",
    description: "Watch your savings and avoided waste add up over time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          How it works
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <FeatureCard
              key={step.title}
              number={index + 1}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
