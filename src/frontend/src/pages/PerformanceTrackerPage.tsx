import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Plus, Timer, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAddLapTime, useLapTimes } from "../hooks/useQueries";

function parseTimeToSeconds(t: string): number | null {
  const match = t.match(/^(\d{1,2}):(\d{2})\.(\d{1,3})$/);
  if (!match) return null;
  return (
    Number.parseInt(match[1]) * 60 +
    Number.parseInt(match[2]) +
    Number.parseInt(match[3]) / 10 ** match[3].length
  );
}

function secondsToTime(s: number): string {
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  const secsStr = secs.toFixed(3).padStart(6, "0");
  return `${mins}:${secsStr}`;
}

export default function PerformanceTrackerPage() {
  const { data: lapTimes = [] } = useLapTimes();
  const addLapTime = useAddLapTime();
  const [trackName, setTrackName] = useState("");
  const [lapTimeInput, setLapTimeInput] = useState("");
  const [error, setError] = useState("");

  const handleAdd = async () => {
    if (!trackName.trim()) {
      setError("Please enter a track name");
      return;
    }
    const seconds = parseTimeToSeconds(lapTimeInput);
    if (seconds === null) {
      setError("Format: mm:ss.ms (e.g. 1:23.456)");
      return;
    }
    setError("");
    addLapTime.mutate({ trackName: trackName.trim(), lapTime: seconds });
    setLapTimeInput("");
    setTrackName("");
  };

  const sorted = [...lapTimes].sort((a, b) =>
    Number(a.sessionDate - b.sessionDate),
  );
  const chartData = sorted.map((entry, i) => ({
    session: `S${i + 1}`,
    time: Number.parseFloat(entry.lapTime.toFixed(3)),
    track: entry.trackName,
  }));

  const bestTime =
    lapTimes.length > 0 ? Math.min(...lapTimes.map((e) => e.lapTime)) : null;
  const latestTime =
    sorted.length > 0 ? sorted[sorted.length - 1].lapTime : null;
  const firstTime = sorted.length > 0 ? sorted[0].lapTime : null;
  const improvement =
    firstTime && latestTime ? ((firstTime - latestTime) / firstTime) * 100 : 0;
  const isImproving = improvement > 0;

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">
          Performance Tracker
        </h1>
        <p className="text-muted-foreground text-sm">
          Log lap times and track your improvement
        </p>
      </div>

      {/* Add lap time form */}
      <div
        data-ocid="tracker.panel"
        className="bg-card border border-border rounded-xl p-4"
      >
        <div className="text-xs uppercase tracking-widest text-primary font-bold mb-3">
          Log Lap Time
        </div>
        <div className="flex flex-col gap-2">
          <Input
            data-ocid="tracker.input"
            placeholder="Track name (e.g. Monza)"
            value={trackName}
            onChange={(e) => setTrackName(e.target.value)}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-10 text-sm"
          />
          <div className="flex gap-2">
            <Input
              data-ocid="tracker.search_input"
              placeholder="mm:ss.ms (e.g. 1:23.456)"
              value={lapTimeInput}
              onChange={(e) => setLapTimeInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-10 text-sm flex-1"
            />
            <Button
              data-ocid="tracker.submit_button"
              type="button"
              onClick={handleAdd}
              disabled={addLapTime.isPending}
              className="bg-primary hover:bg-primary/90 h-10 px-3"
            >
              <Plus size={16} />
            </Button>
          </div>
          {error && (
            <p data-ocid="tracker.error_state" className="text-xs text-primary">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Stats */}
      {lapTimes.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            <Timer size={14} className="text-primary mx-auto mb-1" />
            <div className="font-display font-bold text-sm">
              {bestTime ? secondsToTime(bestTime) : "—"}
            </div>
            <div className="text-xs text-muted-foreground">Best Lap</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            <div className="font-display font-bold text-sm">
              {lapTimes.length}
            </div>
            <div className="text-xs text-muted-foreground">Sessions</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-3 text-center">
            {isImproving ? (
              <TrendingUp size={14} className="text-green-400 mx-auto mb-1" />
            ) : (
              <TrendingDown size={14} className="text-primary mx-auto mb-1" />
            )}
            <div
              className={`font-display font-bold text-sm ${isImproving ? "text-green-400" : "text-primary"}`}
            >
              {improvement !== 0 ? `${Math.abs(improvement).toFixed(1)}%` : "—"}
            </div>
            <div className="text-xs text-muted-foreground">Improvement</div>
          </div>
        </div>
      )}

      {/* Chart */}
      {chartData.length >= 2 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-card border border-border rounded-xl p-4"
        >
          <div className="text-xs uppercase tracking-widest text-primary font-bold mb-3">
            Lap Time Trend
          </div>
          {improvement > 0 && (
            <div className="flex items-center gap-2 mb-3 bg-green-900/20 border border-green-800 rounded-lg p-2">
              <TrendingUp size={14} className="text-green-400" />
              <span className="text-xs text-green-400 font-bold">
                {improvement.toFixed(1)}% improvement since first session!
              </span>
            </div>
          )}
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                <XAxis
                  dataKey="session"
                  tick={{ fill: "oklch(0.60 0 0)", fontSize: 10 }}
                  axisLine={{ stroke: "oklch(0.22 0 0)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "oklch(0.60 0 0)", fontSize: 10 }}
                  axisLine={{ stroke: "oklch(0.22 0 0)" }}
                  tickLine={false}
                  tickFormatter={(v) => `${v}s`}
                  domain={["auto", "auto"]}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.115 0 0)",
                    border: "1px solid oklch(0.22 0 0)",
                    borderRadius: "8px",
                    color: "white",
                    fontSize: 11,
                  }}
                  formatter={(v: number) => [secondsToTime(v), "Lap Time"]}
                  labelFormatter={(l) => `Session ${l}`}
                />
                {bestTime && (
                  <ReferenceLine
                    y={bestTime}
                    stroke="oklch(0.53 0.23 27)"
                    strokeDasharray="4 4"
                    label={{
                      value: "Best",
                      fill: "oklch(0.53 0.23 27)",
                      fontSize: 10,
                    }}
                  />
                )}
                <Line
                  type="monotone"
                  dataKey="time"
                  stroke="oklch(0.53 0.23 27)"
                  strokeWidth={2}
                  dot={{ fill: "oklch(0.53 0.23 27)", r: 4 }}
                  activeDot={{ r: 6, fill: "oklch(0.53 0.23 27)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      ) : lapTimes.length === 1 ? (
        <div className="bg-card border border-border rounded-xl p-4 text-center">
          <p className="text-sm text-muted-foreground">
            Add one more session to see your trend chart!
          </p>
        </div>
      ) : (
        <div
          data-ocid="tracker.empty_state"
          className="bg-card border border-dashed border-border rounded-xl p-8 text-center"
        >
          <Timer size={32} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-bold mb-1">No lap times yet</p>
          <p className="text-xs text-muted-foreground">
            Log your first session to start tracking improvement
          </p>
        </div>
      )}

      {/* Improvement progress bar */}
      {lapTimes.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold uppercase tracking-wide">
              Improvement Goal
            </span>
            <span className="text-primary font-bold text-sm">
              {Math.min(100, Math.abs(improvement)).toFixed(0)}%
            </span>
          </div>
          <Progress
            value={Math.min(100, Math.abs(improvement))}
            className="h-2"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {isImproving
              ? `You're ${improvement.toFixed(1)}% faster than your first session!`
              : "Keep logging sessions to track your improvement."}
          </p>
        </div>
      )}
    </div>
  );
}
