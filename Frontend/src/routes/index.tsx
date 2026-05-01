import { createFileRoute } from "@tanstack/react-router";
import {
  Thermometer,
  Droplets,
  Leaf,
  ShieldCheck,
  Sun,
  Moon,
  Wind,
  Lightbulb,
  Plug,
  Camera,
  AirVent,
  Activity,
  DoorOpen,
  Bell,
  ChevronRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { SectionCard } from "@/components/SectionCard";
import smartHome from "@/assets/smart-home.png";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader
        greeting="Good Evening, Olivia"
        emoji="🌿"
        subtitle="Your home is calm, comfortable and energy-smart."
      />

      <div className="grid grid-cols-12 gap-5">
        {/* Left + center column */}
        <div className="col-span-12 xl:col-span-9 space-y-5">
          {/* Stat row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={Thermometer} label="Temperature" value="24.5°C" meta="Living Room" tone="warm" />
            <StatCard icon={Droplets} label="Humidity" value="46%" meta="Good" tone="leaf" />
            <StatCard icon={Leaf} label="Air Quality" value="Excellent" meta="PM2.5 · 10" tone="sage" />
            <StatCard icon={ShieldCheck} label="Security" value="All Secure" meta="No alerts" tone="warm" />
          </div>

          {/* Live home view */}
          <SectionCard
            title="Live Home View"
            action={
              <div className="flex items-center gap-1 bg-secondary rounded-full p-1">
                <button className="size-8 rounded-full bg-card flex items-center justify-center shadow-soft">
                  <Sun className="size-4 text-warm" />
                </button>
                <button className="size-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  <Moon className="size-4" />
                </button>
              </div>
            }
          >
            <p className="text-xs text-muted-foreground -mt-3 mb-4 flex items-center gap-2">
              <span className="size-2 rounded-full bg-leaf" /> Everything is running smoothly.
            </p>
            <div className="relative bg-gradient-sky rounded-2xl overflow-hidden">
              <img
                src={smartHome}
                alt="Live isometric view of Olivia's smart home"
                width={1024}
                height={896}
                className="w-full h-auto object-contain"
              />
              {/* Floating room chips */}
              <RoomChip className="top-[8%] left-[42%]" label="Bedroom" sub="2 On" />
              <RoomChip className="top-[40%] left-[6%]" label="Living Room" sub="3 On" />
              <RoomChip className="top-[35%] right-[6%]" label="Kitchen" sub="2 On" />
              <RoomChip className="bottom-[8%] left-[10%]" label="Garden" sub="Watering" tone="leaf" />
              <RoomChip className="bottom-[8%] right-[10%]" label="Garage" sub="Closed" tone="warm" />
            </div>
          </SectionCard>

          {/* Devices + Automation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <SectionCard
              title="My Devices"
              action={<ViewAll />}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <DeviceCard icon={Lightbulb} name="Living Room Light" on />
                <DeviceCard icon={Thermometer} name="Thermostat" detail="Cool 24°" on />
                <DeviceCard icon={Plug} name="Smart Plug" detail="Kitchen" on />
                <DeviceCard icon={Camera} name="Security Camera" detail="Front Door" live />
                <DeviceCard icon={AirVent} name="Air Purifier" detail="Bedroom" on />
                <DeviceCard icon={Wind} name="Ceiling Fan" detail="Living" />
              </div>
            </SectionCard>

            <SectionCard title="Automation" action={<ViewAll />}>
              <ul className="space-y-2.5">
                <AutomationRow icon={Thermometer} title="If Temp > 30°C" sub="Then turn on AC" tone="warm" enabled />
                <AutomationRow icon={Activity} title="If Motion Detected" sub="Then turn on Light" tone="leaf" enabled />
                <AutomationRow icon={DoorOpen} title="If Door Unlocked" sub="Then Send Alert" tone="warm" enabled />
                <AutomationRow icon={Droplets} title="If Humidity > 60%" sub="Then turn on Purifier" tone="leaf" enabled />
              </ul>
            </SectionCard>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 xl:col-span-3 space-y-5">
          {/* Weather */}
          <SectionCard title="Weather">
            <div className="-mt-4">
              <div className="text-xs text-muted-foreground">Today, 24 May</div>
              <div className="flex items-end justify-between mt-1">
                <div>
                  <div className="text-4xl font-semibold">28°<span className="text-xl text-muted-foreground">C</span></div>
                  <div className="text-xs text-muted-foreground mt-1">Partly Cloudy</div>
                </div>
                <div className="size-16 rounded-full bg-gradient-warm flex items-center justify-center">
                  <Sun className="size-8 text-warm-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-5 text-center">
                <WeatherStat icon={Thermometer} value="32°C" label="Max" />
                <WeatherStat icon={Thermometer} value="18°C" label="Min" />
                <WeatherStat icon={Wind} value="15 km/h" label="Wind" />
              </div>
            </div>
          </SectionCard>

          {/* Energy Usage */}
          <SectionCard title="Energy Usage" action={<span className="text-xs text-muted-foreground">This Month ▾</span>}>
            <div className="flex items-center gap-4">
              <div>
                <div className="text-3xl font-semibold">349 <span className="text-base text-muted-foreground">kWh</span></div>
                <div className="text-xs text-leaf mt-1">↓ 12% vs last month</div>
              </div>
              <div className="ml-auto">
                <Donut />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-5 text-xs">
              <Legend color="bg-leaf" label="HVAC" value="40%" />
              <Legend color="bg-warm" label="Lighting" value="28%" />
              <Legend color="bg-sage" label="Appliances" value="20%" />
              <Legend color="bg-sand" label="Others" value="12%" />
            </div>
          </SectionCard>

          {/* Recent Activity */}
          <SectionCard title="Recent Activity" action={<ViewAll />}>
            <ul className="space-y-4">
              <Activity_ icon={DoorOpen} title="Front Door unlocked" sub="By Olivia" time="7:45 PM" />
              <Activity_ icon={Lightbulb} title="Living Room light on" sub="By Automation" time="7:30 PM" />
              <Activity_ icon={Bell} title="Motion at Backyard" sub="By Security Camera" time="6:58 PM" />
              <Activity_ icon={Thermometer} title="Thermostat set to 24°C" sub="By Schedule" time="6:30 PM" />
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function ViewAll() {
  return (
    <button className="text-xs text-warm font-medium flex items-center gap-1 hover:underline">
      View All <ChevronRight className="size-3" />
    </button>
  );
}

function RoomChip({ className = "", label, sub, tone }: { className?: string; label: string; sub: string; tone?: "leaf" | "warm" }) {
  const dot =
    tone === "leaf" ? "bg-leaf" : tone === "warm" ? "bg-warm" : "bg-primary";
  return (
    <div className={`absolute ${className} bg-card/95 backdrop-blur rounded-xl shadow-soft border border-border px-3 py-2 text-xs flex items-center gap-2`}>
      <span className={`size-2 rounded-full ${dot}`} />
      <div>
        <div className="font-medium text-foreground">{label}</div>
        <div className="text-muted-foreground text-[10px]">{sub}</div>
      </div>
    </div>
  );
}

function DeviceCard({
  icon: Icon,
  name,
  detail,
  on,
  live,
}: {
  icon: typeof Lightbulb;
  name: string;
  detail?: string;
  on?: boolean;
  live?: boolean;
}) {
  return (
    <div className="bg-secondary/60 rounded-xl p-3 flex flex-col items-center text-center gap-2 border border-border">
      <div className="size-10 rounded-full bg-card flex items-center justify-center shadow-soft">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="text-xs font-medium leading-tight">{name}</div>
      {detail && <div className="text-[10px] text-muted-foreground -mt-1">{detail}</div>}
      {live ? (
        <div className="text-[10px] text-leaf flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-leaf animate-pulse" /> Live
        </div>
      ) : (
        <Toggle on={!!on} />
      )}
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <div className={`w-9 h-5 rounded-full p-0.5 transition ${on ? "bg-primary" : "bg-muted"}`}>
      <div className={`size-4 rounded-full bg-card shadow-soft transition ${on ? "translate-x-4" : ""}`} />
    </div>
  );
}

function AutomationRow({
  icon: Icon,
  title,
  sub,
  tone,
  enabled,
}: {
  icon: typeof Thermometer;
  title: string;
  sub: string;
  tone: "warm" | "leaf";
  enabled: boolean;
}) {
  const bg = tone === "warm" ? "bg-warm/15 text-warm" : "bg-leaf/15 text-leaf";
  return (
    <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-secondary/60 transition">
      <div className={`size-9 rounded-full flex items-center justify-center ${bg}`}>
        <Icon className="size-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
      <Toggle on={enabled} />
    </li>
  );
}

function WeatherStat({ icon: Icon, value, label }: { icon: typeof Thermometer; value: string; label: string }) {
  return (
    <div className="bg-secondary/60 rounded-xl py-2">
      <Icon className="size-4 mx-auto text-muted-foreground" />
      <div className="text-sm font-medium mt-1">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}

function Donut() {
  return (
    <div
      className="size-24 rounded-full grid place-items-center"
      style={{
        background:
          "conic-gradient(var(--leaf) 0 40%, var(--warm) 40% 68%, var(--sage) 68% 88%, var(--sand) 88% 100%)",
      }}
    >
      <div className="size-16 rounded-full bg-card flex items-center justify-center">
        <Activity className="size-5 text-warm" />
      </div>
    </div>
  );
}

function Legend({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`size-2 rounded-full ${color}`} />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto font-medium">{value}</span>
    </div>
  );
}

function Activity_({
  icon: Icon,
  title,
  sub,
  time,
}: {
  icon: typeof DoorOpen;
  title: string;
  sub: string;
  time: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="size-8 rounded-full bg-secondary flex items-center justify-center">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium leading-tight">{title}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
      <div className="text-[11px] text-muted-foreground">{time}</div>
    </li>
  );
}
