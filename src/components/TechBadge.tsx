interface TechBadgeProps {
  name: string;
  variant?: "teal" | "iris";
}

export function TechBadge({ name, variant = "teal" }: TechBadgeProps) {
  const styles = {
    teal: "bg-teal text-white",
    iris: "bg-iris text-white",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide ${styles[variant]}`}
    >
      <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
        <path
          d="M1 4 Q3 1, 6 4 Q9 7, 11 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      {name}
    </span>
  );
}
