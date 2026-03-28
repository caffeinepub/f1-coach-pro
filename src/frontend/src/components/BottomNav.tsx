import { BarChart2, Flag, Home, Lightbulb, Map as MapIcon } from "lucide-react";

type Page = "home" | "tips" | "tracks" | "practice" | "tracker" | "settings";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "tips", label: "Tips", icon: Lightbulb },
  { id: "tracks", label: "Tracks", icon: MapIcon },
  { id: "practice", label: "Practice", icon: Flag },
  { id: "tracker", label: "Tracker", icon: BarChart2 },
];

interface Props {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function BottomNav({ activePage, onNavigate }: Props) {
  return (
    <nav className="flex border-t border-border bg-card">
      {NAV_ITEMS.map((item) => {
        const active = activePage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            data-ocid={`nav.${item.id}.link`}
            onClick={() => onNavigate(item.id)}
            className="flex-1 flex flex-col items-center justify-center py-3 gap-0.5 relative"
          >
            {active && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-b" />
            )}
            <item.icon
              size={20}
              className={active ? "text-primary" : "text-muted-foreground"}
            />
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
