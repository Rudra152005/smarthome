import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { User, Bell, Globe, Moon, Wifi, Shield } from "lucide-react";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

const groups = [
  { icon: User, title: "Account", items: ["Profile", "Members", "Subscription"] },
  { icon: Bell, title: "Notifications", items: ["Push", "Email", "Quiet hours"] },
  { icon: Globe, title: "Preferences", items: ["Language", "Units", "Time zone"] },
  { icon: Moon, title: "Appearance", items: ["Theme", "Accent", "Density"] },
  { icon: Wifi, title: "Network", items: ["Wi-Fi", "Hub", "Bluetooth"] },
  { icon: Shield, title: "Privacy", items: ["Permissions", "Data", "Devices"] },
];

function SettingsPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Settings" subtitle="Tune Natura to your liking." actionLabel="Save" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {groups.map((g) => (
          <SectionCard key={g.title} title={g.title}>
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-leaf/15 text-leaf flex items-center justify-center">
                <g.icon className="size-5" />
              </div>
              <div className="text-xs text-muted-foreground">Manage your {g.title.toLowerCase()} preferences</div>
            </div>
            <ul className="space-y-1">
              {g.items.map((i) => (
                <li key={i} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary cursor-pointer text-sm">
                  <span>{i}</span>
                  <span className="text-muted-foreground">›</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
