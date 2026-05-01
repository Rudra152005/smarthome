import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { Zap } from "lucide-react";

export const Route = createFileRoute("/energy")({ component: EnergyPage });

const days = [
  { d: "Mon", v: 38 }, { d: "Tue", v: 52 }, { d: "Wed", v: 44 },
  { d: "Thu", v: 70 }, { d: "Fri", v: 58 }, { d: "Sat", v: 80 }, { d: "Sun", v: 47 },
];
const max = Math.max(...days.map((x) => x.v));

function EnergyPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Energy" subtitle="Track and reduce your home's footprint." actionLabel="Export" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <SectionCard title="This Month" className="lg:col-span-1">
          <div className="text-4xl font-semibold">349 <span className="text-base text-muted-foreground">kWh</span></div>
          <div className="text-xs text-leaf mt-1">↓ 12% vs last month</div>
        </SectionCard>
        <SectionCard title="Estimated Bill">
          <div className="text-4xl font-semibold">$72.40</div>
          <div className="text-xs text-muted-foreground mt-1">Cycle ends in 9 days</div>
        </SectionCard>
        <SectionCard title="Solar Generated">
          <div className="text-4xl font-semibold text-leaf">128 kWh</div>
          <div className="text-xs text-muted-foreground mt-1">36% of total usage</div>
        </SectionCard>
      </div>

      <SectionCard title="Last 7 Days" action={<Zap className="size-4 text-warm" />}>
        <div className="flex items-end justify-between gap-3 h-56 px-2">
          {days.map((d) => (
            <div key={d.d} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-secondary rounded-t-xl rounded-b-md overflow-hidden flex items-end h-full">
                <div
                  className="w-full bg-gradient-leaf rounded-xl"
                  style={{ height: `${(d.v / max) * 100}%` }}
                />
              </div>
              <div className="text-xs text-muted-foreground">{d.d}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
