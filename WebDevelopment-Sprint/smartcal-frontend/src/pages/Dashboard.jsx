import { useCallback, useEffect, useState } from "react";
import Container from "../components/layout/container";
import Alert from "../components/ui/Alert";
import PantrySection from "../components/dashboard/PantrySection";
import AddItemForm from "../components/dashboard/AddItemForm";
import RecipesSection from "../components/dashboard/RecipesSection";
import ImpactSection from "../components/dashboard/ImpactSection";
import PreferencesSection from "../components/dashboard/PreferencesSection";
import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";

function fetchAll() {
  return Promise.all([
    api.get("/inventory"),
    api.get("/recipes/suggestions"),
    api.get("/analytics"),
  ]);
}

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const [items, setItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const applyData = useCallback(([inventory, suggestions, stats]) => {
    setItems(inventory);
    setRecipes(suggestions);
    setAnalytics(stats);
  }, []);

  const load = useCallback(async () => applyData(await fetchAll()), [applyData]);

  useEffect(() => {
    Promise.all([fetchAll(), api.get("/catalog")])
      .then(([data, ingredients]) => {
        applyData(data);
        setCatalog(ingredients);
      })
      .catch((e) => setError(e.message));
  }, [applyData]);

  // Runs an action, then refreshes everything and shows a message.
  async function act(action, message) {
    setError("");
    setNotice("");
    try {
      await action();
      await load();
      setNotice(message);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  const expiringSoon = items.filter((item) => item.days_left <= 3);

  return (
    <div className="bg-brand-50/40 py-8 sm:py-12">
      <Container className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Hi {user.name.split(" ")[0]}, here is your kitchen
          </h1>
          {expiringSoon.length > 0 ? (
            <p className="mt-1 font-medium text-red-700">
              {expiringSoon.length} {expiringSoon.length === 1 ? "item expires" : "items expire"} within 3 days:{" "}
              {expiringSoon.map((i) => i.label).join(", ")}
            </p>
          ) : (
            <p className="mt-1 text-slate-600">Nothing is about to expire. Nice work.</p>
          )}
        </div>

        <Alert>{error}</Alert>
        <Alert type="success">{notice}</Alert>

        <ImpactSection analytics={analytics} />
        <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
        <RecipesSection
          recipes={recipes}
          onCook={(recipe) => act(() => api.post(`/recipes/${recipe.id}/cook`), `Cooked ${recipe.title}. Pantry updated.`)}
        />
        <PantrySection
          items={items}
          onEdit={(id, data) => act(() => api.patch(`/inventory/${id}`, data), "Item updated.")}
          onDelete={(id) => act(() => api.delete(`/inventory/${id}`), "Item deleted.")}
          onUse={(id) => act(() => api.post(`/inventory/${id}/consume`), "Item marked as used.")}
          onDiscard={(id) => act(() => api.post(`/inventory/${id}/discard`), "Item marked as thrown away.")}
        />
        </div>
        <div className="flex flex-col gap-6">
        <AddItemForm
          catalog={catalog}
          onAdd={(item) => act(() => api.post("/inventory", item), "Ingredient added.")}
        />
        <PreferencesSection
          saved={user.dietary_flags ?? []}
          onSave={(flags) =>
            act(async () => {
              const data = await api.put("/auth/preferences", { dietary_flags: flags });
              setUser({ ...user, dietary_flags: data.user.dietary_flags });
            }, "Preferences saved.")
          }
        />
        </div>
        </div>
      </Container>
    </div>
  );
}
