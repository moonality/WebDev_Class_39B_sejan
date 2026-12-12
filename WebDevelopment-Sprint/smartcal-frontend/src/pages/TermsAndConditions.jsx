import { Link } from "react-router-dom";
import Container from "../components/layout/container";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. About SmartCal",
    body: "SmartCal is an academic project for demonstrating how households can reduce food waste by tracking their pantry, expiry dates and recipes. It is not operated by, endorsed by, or officially connected to any supermarket, food safety authority, health service or government agency. Using SmartCal does not guarantee that any food is safe to eat.",
  },
  {
    title: "2. Your account",
    body: "You must provide a name and a valid email address when registering and keep your sign-in details secure. You are responsible for activity that happens under your account. Please do not share your password or use another person's account.",
  },
  {
    title: "3. Accurate pantry information",
    body: "Only add food you genuinely have and enter reasonably accurate quantities, storage locations and dates. Custom labels should describe the food. Do not enter abusive, threatening, discriminatory, misleading or unlawful text, or private information about other people.",
  },
  {
    title: "4. Scanning and receipts",
    body: "SmartCal is designed to support camera, barcode and receipt scanning so items can be added without typing. Scanning is not available in the current build; this section explains the expected rules if that feature is enabled in a later version. Do not include people, card numbers, loyalty details, addresses or other personal information in scanned photographs or receipts.",
  },
  {
    title: "5. Expiry dates, recipes and food safety",
    body: "Expiry dates are estimates based on general shelf-life rules for the ingredient and where you store it, unless you enter a date yourself. Recipe suggestions and nutrition figures are also approximate. Always check food yourself by looking, smelling and reading the packaging, and do not eat anything you are unsure about. SmartCal is not medical or nutrition advice. If you have an allergy or a medical condition, check every ingredient and label yourself and speak to a qualified professional.",
  },
  {
    title: "6. Your data and impact figures",
    body: "SmartCal stores your name, email address, a securely hashed version of your password, your dietary preferences, your pantry items and your usage history. A login cookie keeps you signed in. SmartCal does not sell your data or share it with third parties. The money saved, food rescued and CO2 avoided shown in the app are rough estimates based on average costs, weights and emission values, not exact measurements.",
  },
  {
    title: "7. Appropriate use and availability",
    body: "You agree not to attempt to disrupt, damage, reverse engineer, overload, or gain unauthorised access to the application, its data or other users' accounts. The project team may restrict accounts that appear to misuse the service. This is a student development project provided for learning and demonstration, so features may change, be unavailable, or contain errors. Do not rely on SmartCal in an emergency. If you suspect food poisoning or an allergic reaction, contact a medical professional or emergency services directly.",
  },
  {
    title: "8. Changes to these terms",
    body: "These terms may be updated as the academic project develops. Continued use after an updated version is published means you acknowledge the revised project rules. These terms are project-use guidance, not a substitute for legal advice or an official privacy policy.",
  },
];

export default function TermsAndConditions() {
  return (
    <div className="bg-slate-50">
      <header className="bg-linear-to-b from-brand-50 to-slate-50 py-12 sm:py-16">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            SmartCal &middot; Project information
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-slate-600">
            Please read these project-use rules before creating an account or
            adding food to your pantry.
          </p>
        </Container>
      </header>

      <Container className="max-w-3xl pb-16">
        <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
          <strong className="text-slate-900">Student project notice</strong>
          <p className="mt-1 text-slate-600">
            SmartCal is a demonstration platform and is not a food safety, health
            or nutrition authority.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900">
                {section.title}
              </h2>
              <p className="mt-2 text-slate-600">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button as={Link} to="/register" variant="outline">
            Back to registration
          </Button>
          <Link to="/" className="font-semibold text-brand-700 hover:underline">
            Return to home &rarr;
          </Link>
        </div>
      </Container>
    </div>
  );
}
