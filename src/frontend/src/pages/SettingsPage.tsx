import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, Loader2, LogOut, Trophy, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useResetProgress,
  useSaveProfile,
  useUserProfile,
} from "../hooks/useQueries";

export default function SettingsPage() {
  const { data: profile, isLoading } = useUserProfile();
  const saveProfile = useSaveProfile();
  const resetProgress = useResetProgress();
  const { clear, identity } = useInternetIdentity();

  const [displayName, setDisplayName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Beginner");

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || "");
      setSkillLevel(profile.skillLevel || "Beginner");
    }
  }, [profile]);

  const handleSave = () => {
    saveProfile.mutate(
      { displayName, skillLevel },
      {
        onSuccess: () => toast.success("Profile saved!"),
        onError: () => toast.error("Failed to save profile"),
      },
    );
  };

  const handleReset = () => {
    resetProgress.mutate(undefined, {
      onSuccess: () => toast.success("Progress reset!"),
      onError: () => toast.error("Failed to reset progress"),
    });
  };

  const principal = identity?.getPrincipal().toString();

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground text-sm">
          Manage your profile and preferences
        </p>
      </div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-xl p-4"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary/20 p-2.5 rounded-full">
            <User size={20} className="text-primary" />
          </div>
          <div>
            <div className="font-bold text-sm">
              {displayName || "Unnamed Racer"}
            </div>
            <div className="text-xs text-muted-foreground">
              {principal ? `${principal.slice(0, 12)}...` : "Not connected"}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label
              htmlFor="displayName"
              className="text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-1.5"
            >
              Display Name
            </label>
            <Input
              id="displayName"
              data-ocid="settings.input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your racing alias"
              className="bg-secondary border-border h-10 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="skillLevel"
              className="text-xs uppercase tracking-widest text-muted-foreground font-bold block mb-1.5"
            >
              Skill Level
            </label>
            <Select value={skillLevel} onValueChange={setSkillLevel}>
              <SelectTrigger
                id="skillLevel"
                data-ocid="settings.select"
                className="bg-secondary border-border h-10 text-sm"
              >
                <SelectValue placeholder="Select skill level" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="Beginner">🟢 Beginner</SelectItem>
                <SelectItem value="Intermediate">🟡 Intermediate</SelectItem>
                <SelectItem value="Advanced">🔴 Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            data-ocid="settings.save_button"
            type="button"
            onClick={handleSave}
            disabled={saveProfile.isPending || isLoading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider h-10 text-sm w-full mt-1"
          >
            {saveProfile.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              "Save Profile"
            )}
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={16} className="text-primary" />
          <span className="text-sm font-bold uppercase tracking-wide">
            Racing Stats
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-secondary rounded-lg p-3">
            <div className="font-display text-lg font-bold text-primary">
              {skillLevel}
            </div>
            <div className="text-xs text-muted-foreground">Current Level</div>
          </div>
          <div className="bg-secondary rounded-lg p-3">
            <div className="font-display text-lg font-bold">Active</div>
            <div className="text-xs text-muted-foreground">Status</div>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-3">
          Danger Zone
        </div>
        <div className="flex flex-col gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                data-ocid="settings.delete_button"
                type="button"
                variant="outline"
                className="w-full border-primary/50 text-primary hover:bg-primary/10 h-10 text-sm font-bold uppercase tracking-wider"
              >
                <AlertTriangle size={14} className="mr-2" /> Reset All Progress
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              data-ocid="settings.dialog"
              className="bg-popover border-border"
            >
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display text-lg">
                  Reset All Progress?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground text-sm">
                  This will permanently delete all your lap times, challenge
                  completions, and checklist progress. This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel
                  data-ocid="settings.cancel_button"
                  className="border-border"
                >
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="settings.confirm_button"
                  onClick={handleReset}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Reset Progress
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button
            data-ocid="settings.secondary_button"
            type="button"
            variant="outline"
            onClick={() => clear()}
            className="w-full border-border text-muted-foreground hover:text-foreground h-10 text-sm font-bold uppercase tracking-wider"
          >
            <LogOut size={14} className="mr-2" /> Sign Out
          </Button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-2">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
