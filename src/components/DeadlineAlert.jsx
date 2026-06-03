export default function DeadlineAlert({ deadline, className = "" }) {
  if (!deadline) {
    return (
      <span className={"inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 " + className}>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Ongoing
      </span>
    );
  }
  const today = new Date();
  const end = new Date(deadline);
  const days = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
  const expired = days < 0;
  const urgent = days >= 0 && days <= 30;

  const color = expired
    ? "text-red-700 dark:text-red-400"
    : urgent
    ? "text-amber-700 dark:text-amber-400"
    : "text-sky-700 dark:text-sky-400";
  const dot = expired
    ? "bg-red-500"
    : urgent
    ? "bg-amber-500"
    : "bg-sky-500";
  const label = expired
    ? "Closed"
    : urgent
    ? `${days} days left`
    : `Closes ${end.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}`;

  return (
    <span className={"inline-flex items-center gap-1 text-xs font-medium " + color + " " + className}>
      <span className={"inline-block w-1.5 h-1.5 rounded-full " + dot} />
      {label}
    </span>
  );
}
