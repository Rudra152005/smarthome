import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { DoorOpen, Lightbulb, Bell, Thermometer, Lock, Camera } from "lucide-react";

export const Route = createFileRoute("/logs")({ component: LogsPage });

const logs = [
  { icon: DoorOpen, title: "Front Door unlocked", by: "Olivia", time: "Today · 7:45 PM" },
  { icon: Lightbulb, title: "Living Room light turned on", by: "Automation", time: "Today · 7:30 PM" },
  { icon: Bell, title: "Motion detected at Backyard", by: "Security Camera", time: "Today · 6:58 PM" },
  { icon: Thermometer, title: "Thermostat set to 24°C", by: "Schedule", time: "Today · 6:30 PM" },
  { icon: Lock, title: "Garage locked", by: "Olivia", time: "Today · 5:12 PM" },
  { icon: Camera, title: "Camera firmware updated", by: "System", time: "Today · 3:00 PM" },
];

function LogsPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Activity Logs" subtitle="A timeline of everything that happens at home." actionLabel="Export" />
      <SectionCard title="Today">
        <ul className="space-y-5">
          {logs.map((l, i) => (
            <li key={i} className="flex items-start gap-4">
              <div className="size-10 rounded-full bg-secondary flex items-center justify-center">
                <l.icon className="size-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{l.title}</div>
                <div className="text-xs text-muted-foreground">By {l.by}</div>
              </div>
              <div className="text-xs text-muted-foreground">{l.time}</div>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
