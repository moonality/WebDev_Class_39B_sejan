import Card from "../ui/Card";
export default function FeatureCard({ number, icon, title, description }) {
  return (
    <Card>
      <div
        className="flex h-10 w-10 items-center justify-center rounded-lg
bg-brand-100 text-xl font-bold text-brand-700"
      >
        {icon ?? number}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </Card>
  );
}
