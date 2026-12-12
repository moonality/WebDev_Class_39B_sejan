import { Link } from "react-router-dom";
import Container from "../components/layout/container";
import HowItWorksSteps from "../components/landing/HowItWorksSteps.jsx";
import CommunityCta from "../components/landing/CommunityCta.jsx";

export default function HowItWorks() {
  return (
    <>
      <section className="bg-brand-700 py-16 text-white sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-100">
            How SmartCal works
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            From a full fridge to fewer wasted meals.
          </h1>
          <p className="mt-4 text-lg text-brand-100">
            SmartCal gives households a simple way to see what food they have,
            when it will go off and what to cook with it.
          </p>
          <Link
            to="/register"
            className="mt-6 inline-block font-semibold underline underline-offset-4"
          >
            Join SmartCal &rarr;
          </Link>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-700">
            The household journey
          </p>
          <h2 className="mt-2 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Four clear steps.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            The current build supports account access, pantry tracking with expiry
            colours, recipe suggestions and impact statistics. Camera scanning and
            push notifications are planned for later.
          </p>
          <div className="mt-10">
            <HowItWorksSteps />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              A transparent student project
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Not a food safety authority.
            </h2>
            <p className="mt-3 text-slate-600">
              SmartCal is an academic project. Expiry dates, nutrition figures and
              savings are estimates, so always check your food yourself before
              eating it. You can read more in the{" "}
              <Link to="/terms" className="font-semibold text-brand-700 underline">
                Terms and Conditions
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <CommunityCta />
    </>
  );
}
