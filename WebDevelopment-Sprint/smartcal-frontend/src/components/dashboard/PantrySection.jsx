import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import FreshnessBadge from "./FreshnessBadge";

function PantryRow({ item, onUse, onDiscard, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [quantity, setQuantity] = useState(String(item.quantity));

  async function save() {
    await onEdit(item.id, { quantity: Number(quantity) });
    setEditing(false);
  }

  return (
    <li className="flex flex-col gap-3 py-3 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="font-semibold text-slate-900">{item.label}</p>
        {editing ? (
          <input
            type="number"
            min="0"
            step="any"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            aria-label={`Quantity of ${item.label}`}
            className="mt-1 min-h-10 w-32 rounded-lg border border-slate-300 px-3"
          />
        ) : (
          <p className="text-sm text-slate-600">{item.quantity} {item.unit} &middot; {item.storage_location}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <FreshnessBadge freshness={item.freshness} daysLeft={item.days_left} />
        {editing ? (
          <>
            <Button className="min-h-9 px-3 text-sm" onClick={save}>Save</Button>
            <Button variant="ghost" className="min-h-9 px-3 text-sm" onClick={() => setEditing(false)}>Cancel</Button>
          </>
        ) : (
          <>
            <Button variant="outline" className="min-h-9 px-3 text-sm" onClick={() => onUse(item.id)}>Used</Button>
            <Button variant="outline" className="min-h-9 px-3 text-sm" onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="danger" className="min-h-9 px-3 text-sm" onClick={() => onDiscard(item.id)}>Thrown away</Button>
            <Button variant="ghost" className="min-h-9 px-3 text-sm text-red-700" onClick={() => window.confirm(`Delete ${item.label}?`) && onDelete(item.id)}>Delete</Button>
          </>
        )}
      </div>
    </li>
  );
}

export default function PantrySection({ items, onUse, onDiscard, onEdit, onDelete }) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Your pantry</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-slate-600">Nothing here yet. Add your first ingredient to get started.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <PantryRow key={item.id} item={item} onUse={onUse} onDiscard={onDiscard} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </Card>
  );
}
