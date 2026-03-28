import { Progress } from "@/components/ui/progress";
import { Check, Flag, Trophy } from "lucide-react";
import { motion } from "motion/react";
import {
  DAILY_CHALLENGES,
  MOTIVATIONAL_MESSAGES,
  type SkillLevel,
} from "../data/seedData";
import {
  useChallengeCompletions,
  useCompleteChallenge,
} from "../hooks/useQueries";

const SKILL_COLORS: Record<SkillLevel, string> = {
  Beginner: "text-green-400 bg-green-900/40 border-green-800",
  Intermediate: "text-yellow-400 bg-yellow-900/40 border-yellow-800",
  Advanced: "text-primary bg-red-900/40 border-red-800",
};

export default function PracticeModePage() {
  const { data: completions = [] } = useChallengeCompletions();
  const completeChallenge = useCompleteChallenge();

  const completedIds = new Set(completions.map(([id]) => id));
  const completedCount = completedIds.size;
  const totalCount = DAILY_CHALLENGES.length;
  const completionPct = Math.round((completedCount / totalCount) * 100);
  const allDone = completedCount === totalCount;
  const motivationalMsg =
    MOTIVATIONAL_MESSAGES[
      Math.floor(Date.now() / 86400000) % MOTIVATIONAL_MESSAGES.length
    ];

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">
          Practice Mode
        </h1>
        <p className="text-muted-foreground text-sm">
          Complete daily challenges to sharpen your skills
        </p>
      </div>

      {/* Progress summary */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold uppercase tracking-wide flex items-center gap-1.5">
            <Flag size={14} className="text-primary" /> Daily Progress
          </span>
          <span className="text-primary font-bold text-sm">
            {completedCount}/{totalCount}
          </span>
        </div>
        <Progress value={completionPct} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2">
          {completionPct}% of today's challenges completed
        </p>
      </div>

      {/* Motivational banner if all done */}
      {allDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          data-ocid="practice.success_state"
          className="bg-primary/10 border border-primary rounded-xl p-4 flex items-center gap-3"
        >
          <Trophy size={24} className="text-primary flex-shrink-0" />
          <div>
            <div className="font-bold text-sm text-primary">
              Champion Performance!
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {motivationalMsg}
            </p>
          </div>
        </motion.div>
      )}

      {/* Challenges list */}
      <div className="flex flex-col gap-3">
        {DAILY_CHALLENGES.map((challenge, i) => {
          const done = completedIds.has(challenge.id);
          return (
            <motion.div
              key={challenge.id}
              data-ocid={`practice.item.${i + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-card border rounded-xl p-4 flex items-start gap-3 transition-colors ${
                done ? "border-primary/30 bg-primary/5" : "border-border"
              }`}
            >
              <button
                type="button"
                data-ocid={`practice.checkbox.${i + 1}`}
                onClick={() => !done && completeChallenge.mutate(challenge.id)}
                disabled={done}
                className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  done
                    ? "bg-primary border-primary"
                    : "border-muted-foreground hover:border-primary"
                }`}
              >
                {done && (
                  <Check size={13} className="text-primary-foreground" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span
                    className={`font-bold text-sm ${done ? "line-through text-muted-foreground" : ""}`}
                  >
                    {challenge.title}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded border font-bold ${SKILL_COLORS[challenge.skillLevel]}`}
                  >
                    {challenge.skillLevel}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    done
                      ? "text-muted-foreground line-through"
                      : "text-muted-foreground"
                  }`}
                >
                  {challenge.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
