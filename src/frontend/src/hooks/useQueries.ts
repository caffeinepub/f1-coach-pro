import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { LapTimeEntry, UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLapTimes() {
  const { actor, isFetching } = useActor();
  return useQuery<LapTimeEntry[]>({
    queryKey: ["lapTimes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerLapTimes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useChallengeCompletions() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, bigint]>>({
    queryKey: ["challengeCompletions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerChallengeCompletions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useChecklistCompletions() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, Array<string>]>>({
    queryKey: ["checklistCompletions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerChecklistCompletions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProgressScore() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["progressScore"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCallerProgressScore();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("No actor");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["userProfile"] }),
  });
}

export function useAddLapTime() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      trackName,
      lapTime,
    }: { trackName: string; lapTime: number }) => {
      if (!actor) throw new Error("No actor");
      return actor.addLapTime(trackName, lapTime);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["lapTimes"] });
      qc.invalidateQueries({ queryKey: ["progressScore"] });
    },
  });
}

export function useCompleteChallenge() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (challengeId: string) => {
      if (!actor) throw new Error("No actor");
      return actor.completeChallenge(challengeId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["challengeCompletions"] });
      qc.invalidateQueries({ queryKey: ["progressScore"] });
    },
  });
}

export function useCompleteChecklistItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      tipId,
      itemId,
    }: { tipId: string; itemId: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.completeChecklistItem(tipId, itemId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["checklistCompletions"] });
      qc.invalidateQueries({ queryKey: ["progressScore"] });
    },
  });
}

export function useResetProgress() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.resetCallerAllProgress();
    },
    onSuccess: () => qc.invalidateQueries(),
  });
}
