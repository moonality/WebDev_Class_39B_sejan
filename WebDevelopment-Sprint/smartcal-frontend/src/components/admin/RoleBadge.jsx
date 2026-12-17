const styles = {
  admin: "bg-brand-100 text-brand-700",
  user: "bg-slate-100 text-slate-700",
};

export default function RoleBadge({ role }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[role]}`}
    >
      {role}
    </span>
  );
}
