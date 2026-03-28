import { ChevronRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { type SkillLevel, TRACK_GUIDES } from "../data/seedData";

const DIFFICULTY_COLORS: Record<SkillLevel, string> = {
  Beginner: "text-green-400 bg-green-900/40 border-green-800",
  Intermediate: "text-yellow-400 bg-yellow-900/40 border-yellow-800",
  Advanced: "text-primary bg-red-900/40 border-red-800",
};

const FILTERS: (SkillLevel | "All")[] = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export default function TrackGuidePage() {
  const [filter, setFilter] = useState<SkillLevel | "All">("All");
  const [expandedTrack, setExpandedTrack] = useState<string | null>(null);

  const filtered = TRACK_GUIDES.filter(
    (t) => filter === "All" || t.difficulty === filter,
  );

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">
          Track Guides
        </h1>
        <p className="text-muted-foreground text-sm">
          Master every circuit on the calendar
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            data-ocid={`tracks.${f.toLowerCase()}.tab`}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
              filter === f
                ? "bg-primary border-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Track cards */}
      <div className="flex flex-col gap-3">
        {filtered.map((track, i) => {
          const isExpanded = expandedTrack === track.id;
          return (
            <motion.div
              key={track.id}
              data-ocid={`tracks.item.${i + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedTrack(isExpanded ? null : track.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{track.flag}</span>
                      <span className="font-bold">{track.name}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin size={10} /> {track.country}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded border font-bold ${DIFFICULTY_COLORS[track.difficulty]}`}
                      >
                        {track.difficulty}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`text-muted-foreground transition-transform mt-1 ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border px-4 pb-4 pt-3"
                >
                  <p className="text-sm text-foreground mb-3">
                    {track.description}
                  </p>
                  <div className="text-xs uppercase tracking-widest text-primary font-bold mb-2">
                    Key Corners
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {track.keyCorners.map((corner) => (
                      <span
                        key={corner}
                        className="text-xs bg-secondary border border-border rounded-md px-2.5 py-1 font-medium"
                      >
                        {corner}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 bg-secondary rounded-lg p-3">
                    <div className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
                      Racing Line Tip
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {track.difficulty === "Beginner" &&
                        "Focus on consistent braking points and smooth exits."}
                      {track.difficulty === "Intermediate" &&
                        "Prioritize late apex technique for improved exit speed."}
                      {track.difficulty === "Advanced" &&
                        "Trail braking and commitment through high-speed sections are key."}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
