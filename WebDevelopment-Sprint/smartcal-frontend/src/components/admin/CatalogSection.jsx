import { useEffect, useMemo, useState } from "react";
import { api } from "../../api/api";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";

function CatalogRow({ item, onUpdated }) {
  const [values, setValues] = useState({
    shelf_pantry: item.shelf_pantry,
    shelf_fridge: item.shelf_fridge,
    shelf_freezer: item.shelf_freezer,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(field, value) {
    setValues((current) => ({ ...current, [field]: Number(value) }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const result = await api.patch(`/admin/catalog/${item.id}`, values);
      onUpdated(result.catalog);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="grid gap-4 lg:grid-cols-[1fr_repeat(3,_160px)_auto] lg:items-end">
      <div>
        <p className="font-semibold text-slate-900">{item.name}</p>
        <p className="text-sm text-slate-500">
          {item.category} · {item.default_unit}
        </p>
      </div>
      {[
        ["shelf_pantry", "Pantry days"],
        ["shelf_fridge", "Fridge days"],
        ["shelf_freezer", "Freezer days"],
      ].map(([field, label]) => (
        <Input
          key={field}
          id={`${item.id}-${field}`}
          label={label}
          type="number"
          min="0"
          max="3650"
          value={values[field]}
          onChange={(e) => handleChange(field, e.target.value)}
        />
      ))}
      <Button disabled={saving} onClick={handleSave}>
        {saving ? "Saving..." : "Save"}
      </Button>
      {error && (
        <div className="lg:col-span-5">
          <Alert>{error}</Alert>
        </div>
      )}
    </Card>
  );
}

export default function CatalogSection() {
  const [catalog, setCatalog] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/catalog")
      .then(setCatalog)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const visibleCatalog = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return catalog;
    return catalog.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term),
    );
  }, [catalog, search]);

  function handleUpdated(updated) {
    setCatalog((current) =>
      current.map((item) => (item.id === updated.id ? updated : item)),
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Ingredient shelf life
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Update the estimated days each ingredient remains fresh by storage location.
        </p>
      </div>
      <Input
        id="catalogSearch"
        label="Search ingredients"
        placeholder="e.g. milk"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Alert>{error}</Alert>
      {loading ? (
        <Card>
          <p className="text-slate-600">Loading catalog...</p>
        </Card>
      ) : visibleCatalog.length > 0 ? (
        <div className="flex flex-col gap-3">
          {visibleCatalog.map((item) => (
            <CatalogRow
              key={`${item.id}-${item.shelf_pantry}-${item.shelf_fridge}-${item.shelf_freezer}`}
              item={item}
              onUpdated={handleUpdated}
            />
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-slate-600">No ingredients match this search.</p>
        </Card>
      )}
    </section>
  );
}
