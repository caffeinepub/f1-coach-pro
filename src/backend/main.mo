import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Float "mo:core/Float";
import Text "mo:core/Text";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Persistent types
  type LapTimeEntry = {
    trackName : Text;
    lapTime : Float;
    sessionDate : Int;
  };

  type UserProfile = {
    displayName : Text;
    skillLevel : Text;
  };

  module LapTimeEntry {
    public func compare(a : LapTimeEntry, b : LapTimeEntry) : Order.Order {
      Int.compare(a.sessionDate, b.sessionDate);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();
  let lapTimes = Map.empty<Principal, List.List<LapTimeEntry>>();
  let checklistCompletions = Map.empty<Principal, Map.Map<Text, List.List<Text>>>();
  let challengeCompletions = Map.empty<Principal, Map.Map<Text, Int>>();

  // Profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(
      caller,
      {
        displayName = profile.displayName;
        skillLevel = profile.skillLevel;
      },
    );
  };

  // Lap time tracking
  public shared ({ caller }) func addLapTime(trackName : Text, lapTime : Float) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add lap times");
    };
    let entry : LapTimeEntry = {
      trackName;
      lapTime;
      sessionDate = Time.now();
    };
    let existingTimes = switch (lapTimes.get(caller)) {
      case (null) { List.empty<LapTimeEntry>() };
      case (?times) { times };
    };
    existingTimes.add(entry);
    lapTimes.add(caller, existingTimes);
  };

  public query ({ caller }) func getCallerLapTimes() : async [LapTimeEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access lap times");
    };
    switch (lapTimes.get(caller)) {
      case (null) { [] };
      case (?times) { times.toArray().sort() };
    };
  };

  public shared ({ caller }) func resetCallerLapTimes() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can reset lap times");
    };
    lapTimes.remove(caller);
  };

  // Tip checklist
  public shared ({ caller }) func completeChecklistItem(tipId : Text, itemId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can complete checklist items");
    };
    let userCompletions = switch (checklistCompletions.get(caller)) {
      case (null) { Map.empty<Text, List.List<Text>>() };
      case (?completions) { completions };
    };
    let existingItems = switch (userCompletions.get(tipId)) {
      case (null) { List.empty<Text>() };
      case (?items) { items };
    };
    existingItems.add(itemId);
    userCompletions.add(tipId, existingItems);
    checklistCompletions.add(caller, userCompletions);
  };

  public query ({ caller }) func getCallerChecklistCompletions() : async [(Text, [Text])] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access checklist completions");
    };
    switch (checklistCompletions.get(caller)) {
      case (null) { [] };
      case (?completions) {
        completions.entries().map(
          func((tipId, items)) { (tipId, items.toArray()) }
        ).toArray();
      };
    };
  };

  public shared ({ caller }) func resetCallerChecklistCompletions() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can reset checklist completions");
    };
    checklistCompletions.remove(caller);
  };

  // Challenge completions
  public shared ({ caller }) func completeChallenge(challengeId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can complete challenges");
    };
    let userChallenges = switch (challengeCompletions.get(caller)) {
      case (null) { Map.empty<Text, Int>() };
      case (?challenges) { challenges };
    };
    userChallenges.add(challengeId, Time.now());
    challengeCompletions.add(caller, userChallenges);
  };

  public query ({ caller }) func getCallerChallengeCompletions() : async [(Text, Int)] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access challenge completions");
    };
    switch (challengeCompletions.get(caller)) {
      case (null) { [] };
      case (?challenges) { challenges.entries().toArray() };
    };
  };

  public shared ({ caller }) func resetCallerChallengeCompletions() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can reset challenges");
    };
    challengeCompletions.remove(caller);
  };

  // Progress calculation
  public query ({ caller }) func getCallerProgressScore() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access progress score");
    };
    let checklistCount = switch (checklistCompletions.get(caller)) {
      case (null) { 0 };
      case (?completions) { completions.size() };
    };
    let challengeCount = switch (challengeCompletions.get(caller)) {
      case (null) { 0 };
      case (?challenges) { challenges.size() };
    };
    let lapTimeCount = switch (lapTimes.get(caller)) {
      case (null) { 0 };
      case (?times) { times.size() };
    };
    checklistCount * 10 + challengeCount * 20 + lapTimeCount * 5;
  };

  public shared ({ caller }) func resetCallerAllProgress() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can reset all progress");
    };
    lapTimes.remove(caller);
    checklistCompletions.remove(caller);
    challengeCompletions.remove(caller);
  };
};
