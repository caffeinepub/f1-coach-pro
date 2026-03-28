import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LapTimeEntry {
    lapTime: number;
    sessionDate: bigint;
    trackName: string;
}
export interface UserProfile {
    displayName: string;
    skillLevel: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addLapTime(trackName: string, lapTime: number): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    completeChallenge(challengeId: string): Promise<void>;
    completeChecklistItem(tipId: string, itemId: string): Promise<void>;
    getCallerChallengeCompletions(): Promise<Array<[string, bigint]>>;
    getCallerChecklistCompletions(): Promise<Array<[string, Array<string>]>>;
    getCallerLapTimes(): Promise<Array<LapTimeEntry>>;
    getCallerProgressScore(): Promise<bigint>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    resetCallerAllProgress(): Promise<void>;
    resetCallerChallengeCompletions(): Promise<void>;
    resetCallerChecklistCompletions(): Promise<void>;
    resetCallerLapTimes(): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
