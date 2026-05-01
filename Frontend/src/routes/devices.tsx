import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import {
  Lightbulb, Thermometer, Camera, AirVent, Plug, Wind, Tv, Speaker, Lock, Refrigerator,
} from "lucide-react";

export const Route = createFileRoute("/devices")({ component: DevicesPage });

const devices = [
  { name: "Living Room Light", room: "Living Room", icon: Lightbulb, on: true },
  { name: "Smart Thermostat", room: "Hallway", icon: Thermometer, on: true },
  { name: "Front Door Camera", room: "Entrance", icon: Camera, on: true },
  { name: "Air Purifier", room: "Bedroom", icon: AirVent, on: true },
  { name: "Kitchen Plug", room: "Kitchen", icon: Plug, on: false },
  { name: "Ceiling Fan", room: "Living Room", icon: Wind, on: false },
  { name: "Smart TV", room: "Living Room", icon: Tv, on: false },
  { name: "Speaker", room: "Bedroom", icon: Speaker, on: true },
  { name: "Smart Lock", room: "Front Door", icon: Lock, on: true },
  { name: "Refrigerator", room: "Kitchen", icon: Refrigerator, on: true },
];

function DevicesPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Devices" subtitle="Manage everything connected to your home." />
      <SectionCard title={`All Devices · ${devices.length}`}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {devices.map((d) => (
            <div key={d.name} className="bg-secondary/50 rounded-2xl p-5 border border-border flex flex-col items-center text-center gap-3">
              <div className={`size-14 rounded-full flex items-center justify-center ${d.on ? "bg-gradient-leaf text-leaf-foreground" : "bg-muted text-muted-foreground"}`}>
                <d.icon className="size-6" />
              </div>
              <div>
                <div className="text-sm font-medium">{d.name}</div>
                <div className="text-xs text-muted-foreground">{d.room}</div>
              </div>
              <div className={`text-xs px-3 py-1 rounded-full ${d.on ? "bg-leaf/15 text-leaf" : "bg-muted text-muted-foreground"}`}>
                {d.on ? "On" : "Off"}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
