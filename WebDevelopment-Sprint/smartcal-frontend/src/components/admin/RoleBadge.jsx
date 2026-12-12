export default function RoleBadge({ role }) {
  const isAdmin = role === "admin";
  return (
    <span
      className={`self-start rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
        isAdmin
          ? "bg-brand-100 text-brand-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {role}
    </span>
  );
}
