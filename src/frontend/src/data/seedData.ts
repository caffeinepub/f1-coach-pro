export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export interface DrivingTip {
  id: string;
  title: string;
  category: "Braking" | "Cornering" | "Acceleration";
  skillLevel: SkillLevel;
  description: string;
  checklist: { id: string; label: string }[];
}

export interface TrackGuide {
  id: string;
  name: string;
  country: string;
  flag: string;
  description: string;
  difficulty: SkillLevel;
  keyCorners: string[];
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
}

export const DRIVING_TIPS: DrivingTip[] = [
  {
    id: "tip-trail-braking",
    title: "Trail Braking",
    category: "Braking",
    skillLevel: "Advanced",
    description:
      "Gradually release brake pressure while turning to maintain front grip and rotate the car.",
    checklist: [
      { id: "tb-1", label: "Did you brake before the corner?" },
      { id: "tb-2", label: "Did you release gradually?" },
      { id: "tb-3", label: "Did you maintain car balance?" },
    ],
  },
  {
    id: "tip-threshold-braking",
    title: "Threshold Braking",
    category: "Braking",
    skillLevel: "Intermediate",
    description:
      "Brake at maximum pressure without locking the wheels for shortest stopping distance.",
    checklist: [
      { id: "thb-1", label: "Did you brake at max pressure?" },
      { id: "thb-2", label: "Did you avoid wheel lock?" },
      { id: "thb-3", label: "Did you brake in a straight line?" },
    ],
  },
  {
    id: "tip-brake-points",
    title: "Brake Points",
    category: "Braking",
    skillLevel: "Beginner",
    description:
      "Learn the exact point to start braking using track markers and reference points.",
    checklist: [
      { id: "bp-1", label: "Did you identify the braking marker?" },
      { id: "bp-2", label: "Did you brake consistently?" },
      { id: "bp-3", label: "Did you avoid braking too early?" },
    ],
  },
  {
    id: "tip-late-apex",
    title: "Late Apex",
    category: "Cornering",
    skillLevel: "Advanced",
    description:
      "Delay turning in to hit a late apex for better exit speed and traction.",
    checklist: [
      { id: "la-1", label: "Did you delay turn-in?" },
      { id: "la-2", label: "Did you hit the late apex?" },
      { id: "la-3", label: "Did you get good exit speed?" },
    ],
  },
  {
    id: "tip-racing-line",
    title: "Racing Line",
    category: "Cornering",
    skillLevel: "Beginner",
    description:
      "Follow the outside-inside-outside line for the fastest path through a corner.",
    checklist: [
      { id: "rl-1", label: "Did you start wide?" },
      { id: "rl-2", label: "Did you hit the apex?" },
      { id: "rl-3", label: "Did you exit wide?" },
    ],
  },
  {
    id: "tip-understeer",
    title: "Understeer Management",
    category: "Cornering",
    skillLevel: "Intermediate",
    description:
      "Manage understeer by reducing steering input and maintaining throttle control.",
    checklist: [
      { id: "us-1", label: "Did you reduce speed before corner?" },
      { id: "us-2", label: "Did you reduce steering input?" },
      { id: "us-3", label: "Did you maintain throttle control?" },
    ],
  },
  {
    id: "tip-smooth-power",
    title: "Smooth Power Application",
    category: "Acceleration",
    skillLevel: "Beginner",
    description:
      "Apply throttle gradually to avoid wheelspin and maximize traction on exit.",
    checklist: [
      { id: "sp-1", label: "Did you wait for full apex?" },
      { id: "sp-2", label: "Did you apply throttle smoothly?" },
      { id: "sp-3", label: "Did you avoid wheelspin?" },
    ],
  },
  {
    id: "tip-traction-zone",
    title: "Traction Zone",
    category: "Acceleration",
    skillLevel: "Intermediate",
    description:
      "Maximize acceleration from the apex by identifying the traction zone correctly.",
    checklist: [
      { id: "tz-1", label: "Did you identify traction zone?" },
      { id: "tz-2", label: "Did you apply full throttle at right point?" },
      { id: "tz-3", label: "Did you track out fully?" },
    ],
  },
  {
    id: "tip-power-oversteer",
    title: "Power Oversteer",
    category: "Acceleration",
    skillLevel: "Advanced",
    description:
      "Use throttle to control oversteer on exit, counter-steering to maintain balance.",
    checklist: [
      { id: "po-1", label: "Did you control throttle precisely?" },
      { id: "po-2", label: "Did you counter-steer?" },
      { id: "po-3", label: "Did you maintain car balance?" },
    ],
  },
];

export const TRACK_GUIDES: TrackGuide[] = [
  {
    id: "track-silverstone",
    name: "Silverstone",
    country: "United Kingdom",
    flag: "🇬🇧",
    description:
      "High-speed corners demand commitment. Copse, Maggots, Becketts are key. Braking hard for Stowe.",
    difficulty: "Intermediate",
    keyCorners: ["Copse", "Maggots", "Becketts", "Chapel", "Stowe"],
  },
  {
    id: "track-monaco",
    name: "Monaco",
    country: "Monaco",
    flag: "🇲🇨",
    description:
      "Narrow streets, zero margin for error. Slow-speed precision. Braking point at Mirabeau is critical.",
    difficulty: "Advanced",
    keyCorners: ["Sainte Devote", "Mirabeau", "Loews", "Portier", "Rascasse"],
  },
  {
    id: "track-monza",
    name: "Monza",
    country: "Italy",
    flag: "🇮🇹",
    description:
      "Temple of Speed. Long straights, heavy braking. Chicanes key to lap time.",
    difficulty: "Beginner",
    keyCorners: [
      "Variante del Rettifilo",
      "Curva Grande",
      "Lesmo 1",
      "Lesmo 2",
      "Parabolica",
    ],
  },
  {
    id: "track-spa",
    name: "Spa-Francorchamps",
    country: "Belgium",
    flag: "🇧🇪",
    description:
      "Eau Rouge commitment, Raidillon flat. Long track, varied conditions. Bus Stop chicane complex.",
    difficulty: "Advanced",
    keyCorners: ["Eau Rouge", "Raidillon", "Pouhon", "Bus Stop", "Blanchimont"],
  },
  {
    id: "track-suzuka",
    name: "Suzuka",
    country: "Japan",
    flag: "🇯🇵",
    description:
      "Figure-8 layout, S-curves need flow. 130R near flat. Complex final sector.",
    difficulty: "Intermediate",
    keyCorners: ["S-Curves", "Degner", "130R", "Casio Triangle", "Spoon"],
  },
  {
    id: "track-bahrain",
    name: "Bahrain",
    country: "Bahrain",
    flag: "🇧🇭",
    description:
      "Technical desert track. Heavy braking zones. Consistent traction key.",
    difficulty: "Beginner",
    keyCorners: ["Turn 1", "Turn 4", "Turn 8", "Turn 11", "Turn 14"],
  },
];

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: "ch-improve-lap",
    title: "Improve Lap Time",
    description: "Improve your best lap time by 0.5 seconds in a time trial.",
    skillLevel: "Beginner",
  },
  {
    id: "ch-clean-laps",
    title: "Clean Lap Master",
    description: "Complete 5 consecutive clean laps without cutting corners.",
    skillLevel: "Beginner",
  },
  {
    id: "ch-brake-late",
    title: "Brake Late Challenge",
    description: "Brake 10 meters later than usual at 3 different corners.",
    skillLevel: "Intermediate",
  },
  {
    id: "ch-perfect-apex",
    title: "Perfect Apex",
    description:
      "Hit the apex on 10 consecutive corners without touching the grass.",
    skillLevel: "Intermediate",
  },
  {
    id: "ch-qualifying-sim",
    title: "Qualifying Sim",
    description: "Complete a full qualifying simulation — 3 flying laps.",
    skillLevel: "Advanced",
  },
  {
    id: "ch-wet-weather",
    title: "Wet Weather Mastery",
    description: "Complete 3 laps in wet conditions without spinning.",
    skillLevel: "Advanced",
  },
];

export const TIP_OF_THE_DAY_MESSAGES = [
  "Every tenth of a second counts. Precision beats aggression.",
  "Smooth is fast. Master the basics before chasing limits.",
  "The apex is your friend — find it on every corner.",
  "Consistency beats speed. 10 clean laps beat 1 fast lap.",
  "Your braking point is your lap time. Nail it every time.",
  "Vision is key — look where you want to go, not where you are.",
  "Tire management is the hidden skill of champions.",
];

export const MOTIVATIONAL_MESSAGES = [
  "Outstanding performance! You're driving like a champion! 🏆",
  "All challenges conquered! You're ready for the grid! 🏁",
  "Incredible dedication! Race wins are in your future! 🥇",
];
