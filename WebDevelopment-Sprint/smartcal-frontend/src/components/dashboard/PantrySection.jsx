import Card from "../ui/Card";
import Button from "../ui/Button";
import FreshnessBadge from "./FreshnessBadge";

export default function PantrySection({ items, onUse, onDiscard }) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Your pantry</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-slate-600">
          Nothing here yet. Add your first ingredient to get started.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-900">{item.label}</p>
                <p className="text-sm text-slate-600">
                  {item.quantity} {item.unit} &middot; {item.storage_location}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <FreshnessBadge freshness={item.freshness} daysLeft={item.days_left} />
                <Button variant="outline" className="min-h-9 px-3 text-sm" onClick={() => onUse(item.id)}>
                  Used
                </Button>
                <Button variant="danger" className="min-h-9 px-3 text-sm" onClick={() => onDiscard(item.id)}>
                  Thrown away
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
