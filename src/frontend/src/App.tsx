import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Toaster } from "@/components/ui/sonner";
import { Flag, Settings } from "lucide-react";
import { useState } from "react";
import BottomNav from "./components/BottomNav";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import DrivingTipsPage from "./pages/DrivingTipsPage";
import PerformanceTrackerPage from "./pages/PerformanceTrackerPage";
import PracticeModePage from "./pages/PracticeModePage";
import SettingsPage from "./pages/SettingsPage";
import TrackGuidePage from "./pages/TrackGuidePage";

type Page = "home" | "tips" | "tracks" | "practice" | "tracker" | "settings";

const PAGE_TITLES: Record<Page, string> = {
  home: "Dashboard",
  tips: "Driving Tips",
  tracks: "Track Guides",
  practice: "Practice Mode",
  tracker: "Lap Tracker",
  settings: "Settings",
};

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const [activePage, setActivePage] = useState<Page>("home");

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="bg-primary w-12 h-12 rounded flex items-center justify-center">
            <Flag className="text-primary-foreground" size={22} />
          </div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest animate-pulse">
            Loading...
          </div>
        </div>
      </div>
    );
  }

  if (!identity) {
    return (
      <>
        <AuthPage />
        <Toaster />
      </>
    );
  }

  const principal = identity.getPrincipal().toString();
  const initials = principal.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[oklch(0.06_0_0)] flex items-center justify-center p-0 sm:p-6">
      {/* Phone frame */}
      <div
        className="w-full max-w-sm sm:rounded-3xl overflow-hidden flex flex-col bg-background sm:shadow-2xl sm:shadow-black/60 relative"
        style={{ minHeight: "100svh", maxHeight: "100svh" }}
      >
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-primary w-7 h-7 rounded flex items-center justify-center">
              <Flag size={14} className="text-primary-foreground" />
            </div>
            <div className="font-display text-sm font-bold uppercase tracking-widest">
              F1 <span className="text-primary">COACH</span>{" "}
              <span className="text-xs font-normal text-muted-foreground tracking-normal">
                Pro
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-[10px] bg-secondary text-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
            <button
              type="button"
              data-ocid="nav.settings.link"
              onClick={() => setActivePage("settings")}
              className={`p-1.5 rounded-md transition-colors ${
                activePage === "settings"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings size={16} />
            </button>
          </div>
        </header>

        {/* Page title bar */}
        {activePage !== "home" && (
          <div className="px-4 py-2 bg-background border-b border-border flex-shrink-0">
            <div className="text-xs uppercase tracking-widest text-primary font-bold">
              {PAGE_TITLES[activePage]}
            </div>
          </div>
        )}

        {/* Content area */}
        <main className="flex-1 overflow-y-auto scrollbar-none px-4 pt-4">
          {activePage === "home" && (
            <DashboardPage onNavigate={setActivePage} />
          )}
          {activePage === "tips" && <DrivingTipsPage />}
          {activePage === "tracks" && <TrackGuidePage />}
          {activePage === "practice" && <PracticeModePage />}
          {activePage === "tracker" && <PerformanceTrackerPage />}
          {activePage === "settings" && <SettingsPage />}
        </main>

        {/* Bottom nav */}
        <div className="flex-shrink-0">
          <BottomNav activePage={activePage} onNavigate={setActivePage} />
        </div>
      </div>

      <Toaster />
    </div>
  );
}
