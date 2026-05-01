import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Sunrise, Moon, Film, BookOpen, Utensils, PartyPopper } from "lucide-react";

export const Route = createFileRoute("/scenes")({ component: ScenesPage });

const scenes = [
  { name: "Good Morning", icon: Sunrise, desc: "Lights on, blinds up, coffee brewing", tone: "bg-gradient-warm text-warm-foreground" },
  { name: "Good Night", icon: Moon, desc: "Dim lights, lock doors, set 22°C", tone: "bg-gradient-leaf text-leaf-foreground" },
  { name: "Movie Time", icon: Film, desc: "Lights 20%, TV on, blinds closed", tone: "bg-primary text-primary-foreground" },
  { name: "Reading", icon: BookOpen, desc: "Warm light, quiet mode", tone: "bg-sand text-primary" },
  { name: "Dinner", icon: Utensils, desc: "Kitchen bright, music on", tone: "bg-gradient-warm text-warm-foreground" },
  { name: "Party", icon: PartyPopper, desc: "Color lights, speakers loud", tone: "bg-gradient-leaf text-leaf-foreground" },
];

function ScenesPage() {
  return (
    <div className="max-w-[1600px] mx-auto">
      <PageHeader greeting="Scenes" subtitle="One tap to set the mood." actionLabel="Create Scene" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {scenes.map((s) => (
          <button
            key={s.name}
            className={`text-left p-6 rounded-2xl shadow-card hover:scale-[1.01] transition ${s.tone}`}
          >
            <s.icon className="size-8" />
            <div className="text-xl font-semibold mt-6">{s.name}</div>
            <div className="text-xs opacity-80 mt-1">{s.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
