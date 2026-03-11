interface BadgeProps {
  label: string;
  variant?: "default" | "teal" | "purple" | "orange" | "blue";
  size?: "sm" | "md";
}

const variantStyles = {
  default: "bg-slate-700/60 text-slate-300 border-slate-600/50",
  teal: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  purple: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

const sizeStyles = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1.5 text-xs",
};

export default function Badge({ label, variant = "default", size = "sm" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-lg border ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {label}
    </span>
  );
}
