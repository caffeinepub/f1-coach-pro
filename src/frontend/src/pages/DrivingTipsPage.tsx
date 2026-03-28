import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DRIVING_TIPS, type SkillLevel } from "../data/seedData";
import {
  useChecklistCompletions,
  useCompleteChecklistItem,
} from "../hooks/useQueries";

const SKILL_COLORS: Record<SkillLevel, string> = {
  Beginner: "bg-green-900/50 text-green-400 border-green-800",
  Intermediate: "bg-yellow-900/50 text-yellow-400 border-yellow-800",
  Advanced: "bg-red-900/50 text-primary border-red-800",
};

export default function DrivingTipsPage() {
  const [expandedTip, setExpandedTip] = useState<string | null>(null);
  const { data: completions = [] } = useChecklistCompletions();
  const completeItem = useCompleteChecklistItem();

  const completionMap = new Map(completions);

  const isItemComplete = (tipId: string, itemId: string) => {
    const items = completionMap.get(tipId) || [];
    return items.includes(itemId);
  };

  const handleCheck = (tipId: string, itemId: string) => {
    if (!isItemComplete(tipId, itemId)) {
      completeItem.mutate({ tipId, itemId });
    }
  };

  const categories = ["Braking", "Cornering", "Acceleration"] as const;

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">
          Driving Tips
        </h1>
        <p className="text-muted-foreground text-sm">
          Master every technique to shave seconds off your lap
        </p>
      </div>

      <Tabs defaultValue="Braking" className="w-full">
        <TabsList className="w-full bg-card border border-border rounded-xl h-auto p-1 grid grid-cols-3">
          {categories.map((cat) => (
            <TabsTrigger
              key={cat}
              value={cat}
              data-ocid={`tips.${cat.toLowerCase()}.tab`}
              className="rounded-lg text-xs font-bold uppercase tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent
            key={cat}
            value={cat}
            className="mt-3 flex flex-col gap-3"
          >
            {DRIVING_TIPS.filter((t) => t.category === cat).map((tip, i) => {
              const isExpanded = expandedTip === tip.id;
              const completedItems = completionMap.get(tip.id) || [];
              const allDone = completedItems.length === tip.checklist.length;

              return (
                <motion.div
                  key={tip.id}
                  data-ocid={`tips.item.${i + 1}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`bg-card border rounded-xl overflow-hidden transition-colors ${
                    allDone
                      ? "border-primary/40 shadow-red-glow-sm"
                      : "border-border"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedTip(isExpanded ? null : tip.id)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-bold text-sm">{tip.title}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded border font-bold ${SKILL_COLORS[tip.skillLevel]}`}
                        >
                          {tip.skillLevel}
                        </span>
                        {allDone && (
                          <span className="text-xs px-2 py-0.5 rounded bg-green-900/50 text-green-400 border border-green-800 font-bold">
                            ✓ Complete
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {tip.description}
                      </p>
                      <div className="text-xs text-muted-foreground mt-1">
                        {completedItems.length}/{tip.checklist.length} checklist
                        items
                      </div>
                    </div>
                    <div className="flex-shrink-0 mt-0.5">
                      {isExpanded ? (
                        <ChevronUp
                          size={16}
                          className="text-muted-foreground"
                        />
                      ) : (
                        <ChevronDown
                          size={16}
                          className="text-muted-foreground"
                        />
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-4 pb-4 pt-3">
                          <p className="text-sm text-foreground mb-3">
                            {tip.description}
                          </p>
                          <div className="text-xs uppercase tracking-widest text-primary font-bold mb-2">
                            Checklist
                          </div>
                          <div className="flex flex-col gap-2">
                            {tip.checklist.map((item, ci) => {
                              const done = isItemComplete(tip.id, item.id);
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  data-ocid={`tips.checkbox.${ci + 1}`}
                                  onClick={() => handleCheck(tip.id, item.id)}
                                  disabled={done}
                                  className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-colors ${
                                    done
                                      ? "border-green-800 bg-green-900/20"
                                      : "border-border hover:border-primary/50 bg-secondary"
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${
                                      done
                                        ? "bg-green-600 border-green-600"
                                        : "border-muted-foreground"
                                    }`}
                                  >
                                    {done && (
                                      <Check size={12} className="text-white" />
                                    )}
                                  </div>
                                  <span
                                    className={`text-xs ${done ? "text-green-400 line-through" : "text-foreground"}`}
                                  >
                                    {item.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
