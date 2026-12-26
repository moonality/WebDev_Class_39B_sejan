const styles = {
  green: "bg-green-100 text-green-700",
  yellow: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
  expired: "bg-red-600 text-white",
};

export default function FreshnessBadge({ freshness, daysLeft }) {
  let label = "Expired";
  if (freshness !== "expired") {
    label = daysLeft === 1 ? "1 day left" : `${daysLeft} days left`;
  }
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${styles[freshness]}`}
    >
      {label}
    </span>
  );
}
