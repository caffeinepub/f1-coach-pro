import { Progress } from "@/components/ui/progress";
import {
  BarChart2,
  ChevronRight,
  Flag,
  Lightbulb,
  Map as MapIcon,
  Timer,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { DAILY_CHALLENGES, TIP_OF_THE_DAY_MESSAGES } from "../data/seedData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useProgressScore } from "../hooks/useQueries";

type Page = "home" | "tips" | "tracks" | "practice" | "tracker" | "settings";

interface Props {
  onNavigate: (page: Page) => void;
}

export default function DashboardPage({ onNavigate }: Props) {
  const { data: progressScore } = useProgressScore();
  const { identity } = useInternetIdentity();

  const tipIndex = useMemo(
    () => Math.floor(Date.now() / 86400000) % TIP_OF_THE_DAY_MESSAGES.length,
    [],
  );
  const tip = TIP_OF_THE_DAY_MESSAGES[tipIndex];

  const principal = identity?.getPrincipal().toString();
  const shortId = principal
    ? `${principal.slice(0, 5)}...${principal.slice(-3)}`
    : "Racer";

  const progressPct = progressScore ? Math.min(100, Number(progressScore)) : 0;

  const navCards = [
    {
      id: "tips",
      label: "Driving Tips",
      icon: Lightbulb,
      desc: "Master every technique",
      page: "tips" as Page,
    },
    {
      id: "tracks",
      label: "Track Guides",
      icon: MapIcon,
      desc: "Learn every circuit",
      page: "tracks" as Page,
    },
    {
      id: "practice",
      label: "Practice Mode",
      icon: Flag,
      desc: "Daily challenges",
      page: "practice" as Page,
    },
    {
      id: "tracker",
      label: "Lap Tracker",
      icon: BarChart2,
      desc: "Track your progress",
      page: "tracker" as Page,
    },
  ];

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Hero banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-xl overflow-hidden h-44"
        style={{
          backgroundImage: `url('/assets/generated/f1-hero.dim_800x400.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
              Welcome back
            </div>
            <div className="font-display text-2xl font-bold uppercase italic text-white tracking-tight leading-none">
              {shortId}
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <div className="font-display text-xl font-bold text-primary">
                {progressPct}%
              </div>
              <div className="text-xs text-muted-foreground">Progress</div>
            </div>
            <div className="text-center">
              <div className="font-display text-xl font-bold text-white">
                PRO
              </div>
              <div className="text-xs text-muted-foreground">Level</div>
            </div>
            <div className="text-center">
              <div className="font-display text-xl font-bold text-white">
                {DAILY_CHALLENGES.length}
              </div>
              <div className="text-xs text-muted-foreground">Challenges</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overall progress */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-xl p-4"
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold uppercase tracking-wide flex items-center gap-1.5">
            <Trophy size={14} className="text-primary" /> Racing Progress
          </span>
          <span className="text-primary font-bold text-sm">{progressPct}%</span>
        </div>
        <Progress value={progressPct} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2">
          Complete tips, challenges &amp; add lap times to level up
        </p>
      </motion.div>

      {/* Tip of the Day */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-card border border-border rounded-xl p-4 flex items-start gap-3"
      >
        <div className="bg-primary/20 p-2.5 rounded-lg flex-shrink-0">
          <Lightbulb size={18} className="text-primary" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
            Tip of the Day
          </div>
          <p className="text-sm text-foreground leading-relaxed">{tip}</p>
        </div>
      </motion.div>

      {/* Quick Nav Grid */}
      <div className="grid grid-cols-2 gap-3">
        {navCards.map((card, i) => (
          <motion.button
            key={card.id}
            type="button"
            data-ocid={`nav.${card.id}.button`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            onClick={() => onNavigate(card.page)}
            className="bg-card border border-border rounded-xl p-4 text-left hover:border-primary/50 transition-colors group"
          >
            <div className="bg-secondary p-2 rounded-lg w-fit mb-2 group-hover:bg-primary/20 transition-colors">
              <card.icon size={18} className="text-primary" />
            </div>
            <div className="font-bold text-sm">{card.label}</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {card.desc}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="grid grid-cols-3 gap-3"
      >
        <div className="bg-card border border-border rounded-xl p-3 text-center">
          <Timer size={16} className="text-primary mx-auto mb-1" />
          <div className="font-display font-bold text-lg">9</div>
          <div className="text-xs text-muted-foreground">Tips</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center">
          <MapIcon size={16} className="text-primary mx-auto mb-1" />
          <div className="font-display font-bold text-lg">6</div>
          <div className="text-xs text-muted-foreground">Tracks</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center">
          <TrendingUp size={16} className="text-primary mx-auto mb-1" />
          <div className="font-display font-bold text-lg">6</div>
          <div className="text-xs text-muted-foreground">Challenges</div>
        </div>
      </motion.div>

      {/* CTA to practice */}
      <motion.button
        type="button"
        data-ocid="dashboard.practice.button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        onClick={() => onNavigate("practice")}
        className="bg-primary rounded-xl p-4 flex items-center justify-between hover:bg-primary/90 transition-colors"
      >
        <div>
          <div className="font-display font-bold uppercase tracking-wide text-primary-foreground">
            Today's Challenges
          </div>
          <div className="text-xs text-primary-foreground/80 mt-0.5">
            Push your limits on track
          </div>
        </div>
        <ChevronRight size={20} className="text-primary-foreground" />
      </motion.button>
    </div>
  );
}
