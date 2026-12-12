import { Link } from "react-router-dom";
import Container from "../components/layout/container";
import Hero from "../components/landing/Hero.jsx";
import Features from "../components/landing/Features.jsx";
import HowItWorksSteps from "../components/landing/HowItWorksSteps.jsx";
import CommunityCta from "../components/landing/CommunityCta.jsx";

const stats = [
  { number: "01", label: "Smart expiry tracking" },
  { number: "02", label: "Waste-saving recipes" },
  { number: "03", label: "Savings and impact stats" },
];

export default function Landing() {
  return (
    <>
      <Hero />
      <section className="border-y border-slate-200 bg-white">
        <Container className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.number}
              className="flex items-center justify-center gap-3 py-5"
            >
              <strong className="text-2xl font-extrabold text-brand-600">
                {stat.number}
              </strong>
              <span className="font-medium text-slate-700">{stat.label}</span>
            </div>
          ))}
        </Container>
      </section>
      <Features />
      <section id="how" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
        <Container>
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-700">
            A simple path to action
          </p>
          <h2 className="mt-2 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Four steps. One kitchen.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Start with what you already have at home and make it easier to see
            what needs using up before it goes to waste.
          </p>
          <div className="mt-10">
            <HowItWorksSteps />
          </div>
          <p className="mt-8 text-center">
            <Link
              to="/how-it-works"
              className="font-semibold text-brand-700 hover:underline"
            >
              Read the full guide &rarr;
            </Link>
          </p>
        </Container>
      </section>
      <CommunityCta />
    </>
  );
}
