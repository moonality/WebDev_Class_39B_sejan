import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";

const FLAGS = [
  "vegan", "vegetarian", "gluten-free", "dairy-free",
  "nut-free", "halal", "kosher", "low-carb",
];

export default function PreferencesSection({ saved, onSave }) {
  const [selected, setSelected] = useState(saved);
  const [saving, setSaving] = useState(false);

  function toggle(flag) {
    setSelected(selected.includes(flag) ? selected.filter((f) => f !== flag) : [...selected, flag]);
  }

  async function handleSave() {
    setSaving(true);
    await onSave(selected);
    setSaving(false);
  }

  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Dietary preferences</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {FLAGS.map((flag) => (
          <label key={flag} className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={selected.includes(flag)}
              onChange={() => toggle(flag)}
              className="h-4 w-4 accent-brand-600"
            />
            {flag}
          </label>
        ))}
      </div>
      <Button className="mt-4" onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save preferences"}
      </Button>
    </Card>
  );
}
