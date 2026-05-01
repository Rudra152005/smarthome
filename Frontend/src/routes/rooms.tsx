import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { Bed, Sofa, UtensilsCrossed, Bath, Trees, Car } from "lucide-react";

export const Route = createFileRoute("/rooms")({ component: RoomsPage });

const rooms = [
  { name: "Bedroom", icon: Bed, devices: 5, temp: "22°C" },
  { name: "Living Room", icon: Sofa, devices: 8, temp: "24°C" },
  { name: "Kitchen", icon: UtensilsCrossed, devices: 6, temp: "23°C" },
  { name: "Bathroom", icon: Bath, devices: 3, temp: "25°C" },
  { name: "Garden", icon: Trees, devices: 4, temp: "21°C" },
  { name: "Garage", icon: Car, devices: 2, temp: "19°C" },
];

function RoomsPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Rooms" subtitle="An overview of every space in your home." actionLabel="Add Room" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {rooms.map((r) => (
          <SectionCard key={r.name} title={r.name} action={<span className="text-xs text-muted-foreground">{r.temp}</span>}>
            <div className="flex items-center gap-4">
              <div className="size-16 rounded-2xl bg-gradient-leaf flex items-center justify-center text-leaf-foreground">
                <r.icon className="size-7" />
              </div>
              <div>
                <div className="text-2xl font-semibold">{r.devices}</div>
                <div className="text-xs text-muted-foreground">connected devices</div>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
