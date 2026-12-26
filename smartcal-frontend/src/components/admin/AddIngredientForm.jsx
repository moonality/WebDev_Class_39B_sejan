import { useState } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { api } from "../../api/api";

const empty = { name: "", category: "", default_unit: "g", grams_per_unit: "1", avg_cost_per_unit: "0.01", co2e_per_kg: "1", shelf_pantry: "7", shelf_fridge: "7", shelf_freezer: "180" };

export default function AddIngredientForm({ onAdded }) {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    const body = { ...form };
    for (const key of Object.keys(body)) if (!["name", "category", "default_unit"].includes(key)) body[key] = Number(body[key]);
    try {
      await api.post("/admin/catalog", body);
      setForm(empty);
      setMessage("Ingredient added");
      onAdded();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const field = (name, label, type = "text") => (
    <Input id={`new-${name}`} label={label} type={type} step="any" value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
  );

  return (
    <form onSubmit={submit} className="mt-4 grid gap-3 rounded-xl border border-dashed border-slate-300 p-4 sm:grid-cols-2 lg:grid-cols-4">
      {field("name", "Name")}
      {field("category", "Category")}
      {field("default_unit", "Unit (g, ml, whole)")}
      {field("grams_per_unit", "Grams per unit", "number")}
      {field("avg_cost_per_unit", "Cost per unit ($)", "number")}
      {field("co2e_per_kg", "CO2e per kg", "number")}
      {field("shelf_pantry", "Pantry days", "number")}
      {field("shelf_fridge", "Fridge days", "number")}
      {field("shelf_freezer", "Freezer days", "number")}
      <div className="flex items-end gap-3">
        <Button type="submit">Add ingredient</Button>
        {message && <span className="pb-3 text-sm text-slate-600">{message}</span>}
      </div>
    </form>
  );
}
