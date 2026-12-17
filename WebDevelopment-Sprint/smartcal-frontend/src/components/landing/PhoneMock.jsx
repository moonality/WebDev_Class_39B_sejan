// A picture of the SmartCal welcome screen, drawn with HTML and Tailwind so it stays sharp at any size.
const modules = [
  { icon: "📷", label: "AI Visual Scanner" },
  { icon: "🍲", label: "Dynamic Recipe Generator" },
  { icon: "⏰", label: "Expiration Tracking & Alerts" },
  { icon: "🛒", label: "Automated Grocery List" },
  { icon: "📊", label: "Macro & Nutrition Balancing" },
  { icon: "🍱", label: "Batch & Meal-Prep Scaling" },
  { icon: "👪", label: "Shared Pantries" },
];

export default function PhoneMock() {
  return (
    <div
      className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-lg lg:justify-self-end"
      role="img"
      aria-label="The SmartCal welcome screen: Cook smarter. Waste less. with a list of the app's seven modules"
    >
      <div className="absolute -left-8 top-1/3 h-44 w-44 rounded-full bg-brand-200/70 blur-3xl" aria-hidden="true" />
      <div
        className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#3d9a63] to-[#14532d] p-6 shadow-xl shadow-brand-900/20 ring-1 ring-brand-900/10 sm:p-8"
        aria-hidden="true"
      >
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />

        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
          🥗
        </div>
        <p className="relative mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl">SmartCal</p>
        <p className="relative mt-1 text-sm text-brand-100">Cook smarter. Waste less.</p>

        <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <div className="flex w-full max-w-[13rem] items-center gap-2 rounded-xl bg-white p-2 shadow-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100">🍃</span>
            <span className="text-xs leading-tight">
              <strong className="block text-slate-900">Spinach</strong>
              <span className="text-red-600">Expires tomorrow</span>
            </span>
          </div>
          <div className="flex w-full max-w-[14rem] items-center gap-2 rounded-xl bg-white p-2 shadow-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100">🍳</span>
            <span className="text-xs leading-tight">
              <strong className="block text-slate-900">Spinach Shakshuka</strong>
              <span className="text-red-600">Uses 3 expiring items</span>
            </span>
          </div>
        </div>

        <ul className="relative mt-6 grid gap-2 sm:grid-cols-2">
          {modules.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2.5 text-sm font-medium text-white"
            >
              <span>{item.icon}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
