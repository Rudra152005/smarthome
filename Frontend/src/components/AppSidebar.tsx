import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Lightbulb,
  Home,
  Workflow,
  Sparkles,
  Zap,
  ShieldCheck,
  ScrollText,
  Settings,
  Leaf,
  ChevronDown,
} from "lucide-react";
import sidebarArt from "@/assets/sidebar-art.png";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Devices", url: "/devices", icon: Lightbulb },
  { title: "Rooms", url: "/rooms", icon: Home },
  { title: "Automation", url: "/automation", icon: Workflow },
  { title: "Scenes", url: "/scenes", icon: Sparkles },
  { title: "Energy", url: "/energy", icon: Zap },
  { title: "Security", url: "/security", icon: ShieldCheck },
  { title: "Logs", url: "/logs", icon: ScrollText },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground rounded-r-3xl overflow-hidden relative">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-8">
        <div className="size-11 rounded-full bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center shadow-soft">
          <Leaf className="size-5 text-leaf" />
        </div>
        <div>
          <div className="font-semibold text-base leading-tight">Natura</div>
          <div className="text-xs opacity-70">Smart Living</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="px-3 flex-1 space-y-1">
        {items.map((item) => {
          const active = pathname === item.url;
          const Icon = item.icon;
          return (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-soft"
                  : "text-sidebar-foreground/85 hover:bg-sidebar-accent"
              }`}
            >
              <Icon className="size-4" />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Decorative art */}
      <div className="relative mt-4 h-40">
        <img
          src={sidebarArt}
          alt=""
          className="absolute inset-0 w-full h-full object-contain opacity-95"
          loading="lazy"
        />
      </div>

      {/* Profile */}
      <div className="m-3 p-3 rounded-2xl bg-sidebar-accent flex items-center gap-3">
        <div className="size-10 rounded-full bg-warm flex items-center justify-center text-warm-foreground font-semibold">
          O
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">Olivia Bennett</div>
          <div className="text-[11px] opacity-70 truncate">olivia.bennett@mail.com</div>
        </div>
        <ChevronDown className="size-4 opacity-70" />
      </div>
    </aside>
  );
}
