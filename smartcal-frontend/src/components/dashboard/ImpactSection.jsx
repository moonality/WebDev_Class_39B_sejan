import Card from "../ui/Card";

function Stat({ label, value, note }) {
  return (
    <Card>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-2 text-3xl font-extrabold text-brand-700">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{note}</p>
    </Card>
  );
}

export default function ImpactSection({ analytics }) {
  if (!analytics) return null;
  const { rescued, wasted } = analytics;
  return (
    <section>
      <h2 className="text-xl font-bold text-slate-900">Your impact</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        <Stat label="Food rescued" value={`${rescued.kg} kg`} note="Used while close to expiry" />
        <Stat label="Money saved" value={`$${rescued.money_saved.toFixed(2)}`} note="Estimated value of rescued food" />
        <Stat label="CO2 avoided" value={`${rescued.co2e_avoided_kg} kg`} note={`Wasted so far: ${wasted.kg} kg`} />
      </div>
    </section>
  );
}
