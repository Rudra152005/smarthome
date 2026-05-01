import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { Thermometer, Activity, DoorOpen, Droplets, Sun, Moon } from "lucide-react";

export const Route = createFileRoute("/automation")({ component: AutomationPage });

const rules = [
  { icon: Thermometer, title: "If Temp > 30°C", sub: "Then turn on AC", on: true },
  { icon: Activity, title: "If Motion Detected", sub: "Then turn on Light", on: true },
  { icon: DoorOpen, title: "If Door Unlocked", sub: "Then Send Alert", on: true },
  { icon: Droplets, title: "If Humidity > 60%", sub: "Then turn on Purifier", on: true },
  { icon: Sun, title: "At Sunrise", sub: "Open blinds & start coffee", on: true },
  { icon: Moon, title: "At 11:00 PM", sub: "Lock doors & dim lights", on: false },
];

function AutomationPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Automation" subtitle="Let your home take care of itself." actionLabel="New Rule" />
      <SectionCard title="Active Rules">
        <ul className="divide-y divide-border">
          {rules.map((r) => (
            <li key={r.title} className="flex items-center gap-4 py-4">
              <div className="size-11 rounded-full bg-leaf/15 text-leaf flex items-center justify-center">
                <r.icon className="size-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{r.title}</div>
                <div className="text-xs text-muted-foreground">{r.sub}</div>
              </div>
              <div className={`w-11 h-6 rounded-full p-0.5 ${r.on ? "bg-primary" : "bg-muted"}`}>
                <div className={`size-5 rounded-full bg-card transition ${r.on ? "translate-x-5" : ""}`} />
              </div>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
