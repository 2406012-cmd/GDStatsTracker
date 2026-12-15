export type StatCategory = "all" | "collectibles" | "progression";

export interface GDStatItem {
  id: string;
  label: string;
  value: number;
  category: Exclude<StatCategory, "all">;
  badge: string;
  description: string;
  accentColor: string;
  borderHover: string;
  iconBg: string;
  iconColor: string;
}

export const playerProfile = {
  username: "GDSkyHIgh",
  title: "Casual Demon Grinder",
  globalRank: "#1,428",
  accountId: "18492031",
  version: "GD 2.209",
  clan: "SKY",
  playerLevel: 42,
  xpProgress: 78,
};

export const gdStatsData: GDStatItem[] = [
  {
    id: "stars",
    label: "Stars",
    value: 27180,
    category: "progression",
    badge: "Classic Mode",
    description: "Total Stars Gained From Completing Main Levels, Map PAcks, and User Created Levels.",
    accentColor: "text-amber-400",
    borderHover: "hover:border-amber-400/50",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    id: "diamonds",
    label: "Diamonds",
    value: 42236,
    category: "collectibles",
    badge: "Quests & Chests",
    description: "Obtained from Gauntlets, Demon Chests, and Quests",
    accentColor: "text-sky-400",
    borderHover: "hover:border-sky-400/50",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    iconColor: "text-sky-400",
  },
  {
    id: "secret-coins",
    label: "Secret Coins",
    value: 157,
    category: "collectibles",
    badge: "Official & Map Packs",
    description: "Secret Coins Gained From Completing Official Levels and Map Packs.",
    accentColor: "text-yellow-400",
    borderHover: "hover:border-yellow-400/50",
    iconBg: "bg-yellow-500/10 border-yellow-500/20",
    iconColor: "text-yellow-400",
  },
  {
    id: "user-coins",
    label: "User Coins",
    value: 2655,
    category: "collectibles",
    badge: "Coin Grinder",
    description: "Verified User Coins Gained From Completing User Levels With 1-3 User Coins.",
    accentColor: "text-slate-200",
    borderHover: "hover:border-slate-300/50",
    iconBg: "bg-slate-400/10 border-slate-400/20",
    iconColor: "text-slate-200",
  },
  {
    id: "demons",
    label: "Demons",
    value: 1570,
    category: "progression",
    badge: "Demon Hunter",
    description: "Gained From Beating Demons Levels From Easy Demon to Extreme Demon.",
    accentColor: "text-rose-500",
    borderHover: "hover:border-rose-500/50",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    iconColor: "text-rose-500",
  },
  {
    id: "creator-points",
    label: "Creator Points",
    value: 0,
    category: "progression",
    badge: "Creator Focused",
    description: "Creator Poins That Gained From Getting an User Levels Featured",
    accentColor: "text-emerald-400",
    borderHover: "hover:border-emerald-400/50",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    id: "moons",
    label: "Moons",
    value: 445,
    category: "progression",
    badge: "Platformer 2.2",
    description: "Total Moons Gained From Completing Platformer Levels.",
    accentColor: "text-indigo-400",
    borderHover: "hover:border-indigo-400/50",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    iconColor: "text-indigo-400",
  },
];

export const demonBreakdown = [
  { tier: "Easy Demon", count: 1150, color: "bg-sky-400" },
  { tier: "Medium Demon", count: 240, color: "bg-emerald-400" },
  { tier: "Hard Demon", count: 60, color: "bg-amber-400" },
  { tier: "Insane Demon", count: 58, color: "bg-orange-500" },
  { tier: "Extreme Demon", count: 7, color: "bg-rose-500" },
];

export const levelProgressionData = [
  {
    id: "stars-prog",
    label: "Classic Stars",
    current: 27180,
    target: 30000,
    barColor: "bg-amber-400",
  },
  {
    id: "moons-prog",
    label: "Platformer Moons",
    current: 445,
    target: 500,
    barColor: "bg-indigo-400",
  },
  {
    id: "demons-prog",
    label: "Demon Completions",
    current: 1570,
    target: 2000,
    barColor: "bg-rose-500",
  },
  {
    id: "coins-prog",
    label: "Verified User Coins",
    current: 2655,
    target: 3000,
    barColor: "bg-sky-400",
  },
];

export const recentCompletions = [
  {
    level: "Mizureta",
    creator: "Dutchiee & More",
    difficulty: "Extreme Demon",
    reward: "10 Stars",
    attempts: "7.820 att",
    progress: 100,
  },
  {
    level: "Feel Alive",
    creator: "Loc9e & More",
    difficulty: "Extreme Demon",
    reward: "10 Stars",
    attempts: "4,310 att",
    progress: 100,
  },
  {
    level: "9blue",
    creator: "Nikverr & Sardina",
    difficulty: "Extreme Demon",
    reward: "10 Stars",
    attempts: "1,987 att",
    progress: 100,
  },
];