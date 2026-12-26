export default function Avatar({ user, className = "h-10 w-10" }) {
  if (user?.avatar_url) {
    return <img src={user.avatar_url} alt={`${user.name}'s profile picture`} className={`${className} rounded-full object-cover`} />;
  }
  return (
    <span className={`${className} flex items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700`}>
      {user?.name?.[0]?.toUpperCase() ?? "?"}
    </span>
  );
}
