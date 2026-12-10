import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { validateItem } from "../../utils/Validators";

const LOCATIONS = ["fridge", "freezer", "pantry", "countertop"];

export default function AddItemForm({ catalog, onAdd }) {
  const [form, setForm] = useState({ catalogId: "", quantity: "", storageLocation: "fridge" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const selected = catalog.find((c) => String(c.id) === form.catalogId);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateItem(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const added = await onAdd({
      catalogId: Number(form.catalogId),
      quantity: Number(form.quantity),
      storageLocation: form.storageLocation,
    });
    setSubmitting(false);
    if (added) setForm({ ...form, quantity: "" });
  }

  const selectClass =
    "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100";

  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Add an ingredient</h2>
      <p className="mt-1 text-sm text-slate-600">
        The expiry date is worked out from the ingredient and where you store it.
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="catalogId" className="text-sm font-medium text-slate-700">
            Ingredient
          </label>
          <select id="catalogId" name="catalogId" value={form.catalogId} onChange={handleChange} className={selectClass}>
            <option value="">Choose...</option>
            {catalog.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.catalogId && <p className="text-sm text-red-600">{errors.catalogId}</p>}
        </div>
        <Input
          id="quantity"
          name="quantity"
          type="number"
          step="any"
          min="0"
          label={`Quantity${selected ? ` (${selected.default_unit})` : ""}`}
          placeholder="e.g. 200"
          value={form.quantity}
          onChange={handleChange}
          error={errors.quantity}
        />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="storageLocation" className="text-sm font-medium text-slate-700">
            Stored in
          </label>
          <select
            id="storageLocation"
            name="storageLocation"
            value={form.storageLocation}
            onChange={handleChange}
            className={selectClass}
          >
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Adding..." : "Add to pantry"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
