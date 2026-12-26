import { useEffect, useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import AddIngredientForm from "./AddIngredientForm";
import { api } from "../../api/api";

function CatalogRow({ item, onDelete }) {
  const [days, setDays] = useState({
    shelf_pantry: String(item.shelf_pantry),
    shelf_fridge: String(item.shelf_fridge),
    shelf_freezer: String(item.shelf_freezer),
  });
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setDays({ ...days, [e.target.name]: e.target.value });
    setStatus("");
  }

  async function handleSave() {
    setSaving(true);
    setStatus("");
    try {
      await api.patch(`/admin/catalog/${item.id}`, {
        shelf_pantry: Number(days.shelf_pantry),
        shelf_fridge: Number(days.shelf_fridge),
        shelf_freezer: Number(days.shelf_freezer),
      });
      setStatus("Saved");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="flex flex-col gap-3 py-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="font-semibold text-slate-900">{item.name}</p>
        <p className="text-sm text-slate-600">
          {item.category} &middot; measured in {item.default_unit}
        </p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <Input
          id={`pantry-${item.id}`}
          name="shelf_pantry"
          type="number"
          min="0"
          label="Pantry (days)"
          className="w-28"
          value={days.shelf_pantry}
          onChange={handleChange}
        />
        <Input
          id={`fridge-${item.id}`}
          name="shelf_fridge"
          type="number"
          min="0"
          label="Fridge (days)"
          className="w-28"
          value={days.shelf_fridge}
          onChange={handleChange}
        />
        <Input
          id={`freezer-${item.id}`}
          name="shelf_freezer"
          type="number"
          min="0"
          label="Freezer (days)"
          className="w-28"
          value={days.shelf_freezer}
          onChange={handleChange}
        />
        <Button variant="outline" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </Button>
        <Button variant="danger" onClick={() => onDelete(item)}>Delete</Button>
        {status && (
          <span
            className={`pb-3 text-sm ${status === "Saved" ? "text-green-700" : "text-red-600"}`}
          >
            {status}
          </span>
        )}
      </div>
    </li>
  );
}

export default function CatalogSection() {
  const [catalog, setCatalog] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const reload = () => api.get("/catalog").then(setCatalog).catch((e) => setError(e.message));
  async function remove(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    setError("");
    try {
      await api.delete(`/admin/catalog/${item.id}`);
      await reload();
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    api
      .get("/catalog")
      .then(setCatalog)
      .catch((e) => setError(e.message));
  }, []);

  const visible = catalog.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <Card>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Ingredient catalog</h2>
          <p className="mt-1 text-sm text-slate-600">
            Shelf life sets the expiry date for new items. Changes do not affect items
            already in someone&apos;s pantry.
          </p>
        </div>
        <div className="sm:w-64">
          <Input
            id="catalogSearch"
            label="Search ingredients"
            placeholder="e.g. spinach"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <AddIngredientForm onAdded={reload} />
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {visible.length === 0 ? (
        <p className="mt-4 text-slate-600">No ingredients match.</p>
      ) : (
        <ul className="mt-2 divide-y divide-slate-100">
          {visible.map((item) => (
            <CatalogRow key={item.id} item={item} onDelete={remove} />
          ))}
        </ul>
      )}
    </Card>
  );
}
