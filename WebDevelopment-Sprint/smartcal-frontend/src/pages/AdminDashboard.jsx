import { useEffect, useMemo, useState } from "react";
import Container from "../components/layout/container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import StatCard from "../components/admin/StatCard";
import RoleBadge from "../components/admin/RoleBadge";
import CatalogSection from "../components/admin/CatalogSection";
import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";

const ROLES = ["user", "admin"];

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [filterRole, setFilterRole] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    const query = filterRole ? `?role=${filterRole}` : "";
    Promise.all([api.get(`/admin/users${query}`), api.get("/admin/stats")])
      .then(([list, summary]) => {
        if (!active) return;
        setUsers(list);
        setStats(summary);
        setError("");
      })
      .catch((e) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filterRole, refreshKey]);

  function handleFilterChange(e) {
    setLoading(true);
    setFilterRole(e.target.value);
  }

  function handleRefresh() {
    setLoading(true);
    setRefreshKey((key) => key + 1);
  }

  async function updateRole(target, role) {
    setUpdating(target.id);
    setError("");
    try {
      const result = await api.patch(`/admin/users/${target.id}/role`, { role });
      setUsers((current) =>
        current.map((item) =>
          item.id === target.id ? { ...item, role: result.user.role } : item,
        ),
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setUpdating(null);
    }
  }

  const visibleUsers = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return users;
    return users.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term),
    );
  }, [users, search]);

  const selectClass =
    "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 disabled:opacity-60";

  return (
    <div className="bg-slate-50 py-8 sm:py-12">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              SmartCal administration
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Platform management
            </h1>
            <p className="mt-1 text-slate-600">
              Review accounts, manage roles and keep ingredient shelf-life data up to date.
            </p>
          </div>
          <span className="self-start rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
            Admin
          </span>
        </div>

        <p className="text-sm text-slate-600">
          Signed in as <strong>{user.name}</strong> ({user.email})
        </p>

        {stats && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Registered users"
                value={stats.users}
                note={`${stats.admins} ${stats.admins === 1 ? "admin" : "admins"}`}
              />
              <StatCard
                label="Active pantry items"
                value={stats.active_items}
                note="Across all users"
              />
              <StatCard
                label="Expiring within 3 days"
                value={stats.expiring_items}
                note="Includes expired items"
              />
              <StatCard
                label="Thrown away"
                value={stats.discarded_entries}
                note={`${stats.consumed_entries} used instead`}
              />
            </div>
            <p className="text-sm text-slate-600">
              Platform impact: {stats.rescued_kg.toFixed(2)} kg rescued &middot; $
              {stats.money_saved.toFixed(2)} saved &middot;{" "}
              {stats.co2e_avoided_kg.toFixed(2)} kg CO2 avoided (estimates)
            </p>
          </>
        )}

        <div>
          <h2 className="text-xl font-bold text-slate-900">User directory</h2>
          <p className="mt-1 text-sm text-slate-600">
            Change a role using the control on each account. You cannot change your own role.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filterRole" className="text-sm font-medium text-slate-700">
              Role
            </label>
            <select
              id="filterRole"
              value={filterRole}
              onChange={handleFilterChange}
              className={selectClass}
            >
              <option value="">All roles</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
          <Input
            id="userSearch"
            label="Search name or email"
            placeholder="e.g. sejan"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="outline" onClick={handleRefresh}>
            Refresh
          </Button>
        </div>

        <Alert>{error}</Alert>

        {loading ? (
          <Card>
            <p className="text-slate-600">Loading accounts...</p>
          </Card>
        ) : visibleUsers.length > 0 ? (
          <div className="flex flex-col gap-3">
            {visibleUsers.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
                    {item.active_items} active {item.active_items === 1 ? "item" : "items"}
                    {item.dietary_flags.length > 0 && ` · ${item.dietary_flags.join(", ")}`}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    {item.name}
                    {item.id === user.id && (
                      <span className="ml-2 text-sm font-normal text-slate-500">(you)</span>
                    )}
                  </h3>
                  <p className="text-slate-600">{item.email}</p>
                  <p className="text-sm text-slate-500">Joined {formatDate(item.created_at)}</p>
                </div>
                <div className="flex flex-col gap-2 sm:w-48">
                  <RoleBadge role={item.role} />
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`role-${item.id}`}
                      className="text-sm font-medium text-slate-700"
                    >
                      Update role
                    </label>
                    <select
                      id={`role-${item.id}`}
                      value={item.role}
                      disabled={updating === item.id || item.id === user.id}
                      onChange={(e) => updateRole(item, e.target.value)}
                      className={selectClass}
                    >
                      {ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <p className="text-slate-600">No accounts match these filters.</p>
          </Card>
        )}

        <CatalogSection />

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
          <strong className="text-slate-900">Admin features still to be developed</strong>
          <p className="mt-1">
            Adding or removing catalog ingredients, recipe management, deleting accounts,
            usage trends over time, CSV export and moderation tools are not part of the
            current API.
          </p>
        </div>
      </Container>
    </div>
  );
}
