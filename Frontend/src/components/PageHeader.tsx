import { Bell, Plus, Search } from "lucide-react";

interface PageHeaderProps {
  greeting: string;
  subtitle: string;
  emoji?: string;
  actionLabel?: string;
}

export function PageHeader({ greeting, subtitle, emoji, actionLabel = "Add Device" }: PageHeaderProps) {
  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground flex items-center gap-2">
          {greeting}
          {emoji && <span className="text-2xl">{emoji}</span>}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-card rounded-full px-4 py-2.5 shadow-soft border border-border w-72">
          <Search className="size-4 text-muted-foreground" />
          <input
            placeholder="Search devices, scenes…"
            className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground"
          />
        </div>
        <button className="size-11 rounded-full bg-card shadow-soft border border-border flex items-center justify-center relative hover:bg-secondary transition">
          <Bell className="size-4" />
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-warm" />
        </button>
        <button className="h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-soft hover:opacity-90 transition">
          <Plus className="size-4" />
          {actionLabel}
        </button>
      </div>
    </header>
  );
}
