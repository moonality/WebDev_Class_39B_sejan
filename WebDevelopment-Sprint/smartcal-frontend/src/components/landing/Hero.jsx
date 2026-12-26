import Container from "../layout/container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";
import PhoneMock from "./PhoneMock";

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-brand-50">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
            Cook smarter. Waste less.
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-brand-900 sm:text-5xl lg:text-6xl">
            Turn what is in your kitchen into meals, not waste
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
            SmartCal tracks your pantry, warns you before food expires and suggests
            recipes that use up your near-expiry ingredients, so you save money and
            cut food waste.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/register" className="sm:min-w-44">
              Get started
            </Button>
            <Button as="a" href="#features" variant="outline">
              See features
            </Button>
          </div>
        </div>

        <PhoneMock />
      </Container>
    </section>
  );
}
