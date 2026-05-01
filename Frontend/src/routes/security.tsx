import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { ShieldCheck, Camera, Lock, Bell, DoorOpen } from "lucide-react";

export const Route = createFileRoute("/security")({ component: SecurityPage });

const cameras = ["Front Door", "Backyard", "Garage", "Living Room"];

function SecurityPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Security" subtitle="Your home is protected, 24/7." actionLabel="Arm System" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-2 bg-gradient-leaf text-leaf-foreground rounded-2xl p-6 shadow-card flex items-center gap-5">
          <div className="size-16 rounded-full bg-card/20 flex items-center justify-center">
            <ShieldCheck className="size-8" />
          </div>
          <div>
            <div className="text-2xl font-semibold">All Secure</div>
            <div className="text-sm opacity-90">No active alerts. All sensors online.</div>
          </div>
        </div>
        <SectionCard title="Quick Actions">
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-secondary p-4 rounded-xl text-sm font-medium flex flex-col items-center gap-2"><Lock className="size-5 text-primary" />Lock All</button>
            <button className="bg-secondary p-4 rounded-xl text-sm font-medium flex flex-col items-center gap-2"><Bell className="size-5 text-warm" />Test Alarm</button>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Cameras">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cameras.map((c) => (
            <div key={c} className="rounded-2xl overflow-hidden border border-border bg-secondary">
              <div className="aspect-video bg-gradient-to-br from-primary to-leaf relative flex items-center justify-center">
                <Camera className="size-8 text-leaf-foreground opacity-80" />
                <span className="absolute top-2 left-2 text-[10px] bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">● LIVE</span>
              </div>
              <div className="p-3 text-sm font-medium flex items-center gap-2">
                <DoorOpen className="size-4 text-muted-foreground" /> {c}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
