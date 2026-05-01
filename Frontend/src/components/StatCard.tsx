import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  meta: string;
  tone?: "warm" | "leaf" | "sage" | "sand";
}

const toneMap: Record<string, string> = {
  warm: "bg-gradient-warm text-warm-foreground",
  leaf: "bg-gradient-leaf text-leaf-foreground",
  sage: "bg-sage text-primary",
  sand: "bg-sand text-primary",
};

export function StatCard({ icon: Icon, label, value, meta, tone = "leaf" }: StatCardProps) {
  return (
    <div className="bg-card rounded-2xl p-5 shadow-soft border border-border flex items-center gap-4">
      <div className={`size-12 rounded-full flex items-center justify-center shrink-0 ${toneMap[tone]}`}>
        <Icon className="size-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-xl font-semibold text-foreground leading-tight">{value}</div>
        <div className="text-xs text-muted-foreground mt-0.5 truncate">{meta}</div>
      </div>
    </div>
  );
}
