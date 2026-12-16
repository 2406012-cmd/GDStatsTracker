// File: src/app/page.tsx (atau app/page.tsx jika tanpa folder src)
"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Star,
  Gem,
  RefreshCw,
  FolderGit2,
  Trophy,
  Gamepad2,
  ShieldCheck,
  Sparkles,
  LayoutGrid,
  BarChart3,
  ListChecks,
} from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { ProgressionCrud } from "@/components/progressioncrud";
import {
  playerProfile,
  gdStatsData,
  demonBreakdown,
  recentCompletions,
  type StatCategory,
} from "@/data/gdStats";

// Mapping custom icon PNG dari folder public/Icons/
const customIconMap: Record<string, string> = {
  stars: "/Icons/star.png",
  diamonds: "/Icons/diamond.png",
  "secret-coins": "/Icons/secret-coins.png",
  "user-coins": "/Icons/user-coins.png",
  demons: "/Icons/demon.png",
  "creator-points": "/Icons/creator-points.png",
  moons: "/Icons/moon.png",
};

// Fallback ikon Lucide untuk stat yang belum memakai gambar PNG
const iconMap: Record<string, React.ElementType> = {
  stars: Star,
  diamonds: Gem,
};

type ActiveTabBar = "all" | "stats" | "progress-crud";

export default function GDStatsTrackerPage() {
  const [selectedCategory, setSelectedCategory] = useState<StatCategory>("all");
  const [activeBar, setActiveBar] = useState<ActiveTabBar>("all");
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState("Baru saja");

  const filteredStats =
    selectedCategory === "all"
      ? gdStatsData
      : gdStatsData.filter((stat) => stat.category === selectedCategory);

  const handleSyncStats = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const now = new Date();
      setLastSynced(
        now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      );
    }, 600);
  };

  const totalDemons = 1570;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="#38bdf8"
      />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-3 md:py-0 md:h-16 flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-sky-500 flex items-center justify-center text-slate-950 shadow-md shadow-sky-500/20">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <span>
              GDStats<span className="text-sky-400">.tracker</span>
            </span>
          </div>

          {/* Filter Kategori Statistik */}
          <nav className="order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-center gap-2">
            <Button
              size="sm"
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }
            >
              Semua Stats (7)
            </Button>
            <Button
              size="sm"
              variant={
                selectedCategory === "progression" ? "default" : "outline"
              }
              onClick={() => setSelectedCategory("progression")}
              className={
                selectedCategory === "progression"
                  ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }
            >
              Progression
            </Button>
            <Button
              size="sm"
              variant={
                selectedCategory === "collectibles" ? "default" : "outline"
              }
              onClick={() => setSelectedCategory("collectibles")}
              className={
                selectedCategory === "collectibles"
                  ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }
            >
              Collectibles
            </Button>
          </nav>

          {/* Action Buttons */}
          <div className="order-2 md:order-3 flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSyncStats}
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${isSyncing ? "animate-spin text-sky-400" : ""}`}
              />
              {isSyncing ? "Syncing..." : "Refresh Stats"}
            </Button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonVariants({ variant: "outline", size: "sm" })} border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hidden sm:inline-flex`}
            >
              <FolderGit2 className="w-4 h-4 mr-2" />
              GitHub Repo
            </a>
          </div>
        </div>
      </header>

      {/* Bar Navigasi Baru untuk Berpindah Tampilan / Progress Level CRUD */}
      <div className="relative z-10 border-b border-slate-800/60 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-2.5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400 mr-2">
            Tampilan Menu:
          </span>
          <Button
            size="sm"
            variant={activeBar === "all" ? "default" : "ghost"}
            onClick={() => setActiveBar("all")}
            className={
              activeBar === "all"
                ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold h-8"
                : "text-slate-300 hover:text-white hover:bg-slate-800/70 h-8"
            }
          >
            <LayoutGrid className="w-3.5 h-3.5 mr-1.5" />
            Semua Panel
          </Button>
          <Button
            size="sm"
            variant={activeBar === "stats" ? "default" : "ghost"}
            onClick={() => setActiveBar("stats")}
            className={
              activeBar === "stats"
                ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold h-8"
                : "text-slate-300 hover:text-white hover:bg-slate-800/70 h-8"
            }
          >
            <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
            Statistik & Demon
          </Button>
          <Button
            size="sm"
            variant={activeBar === "progress-crud" ? "default" : "ghost"}
            onClick={() => setActiveBar("progress-crud")}
            className={
              activeBar === "progress-crud"
                ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold h-8"
                : "text-slate-300 hover:text-white hover:bg-slate-800/70 h-8"
            }
          >
            <ListChecks className="w-3.5 h-3.5 mr-1.5" />
            Progress Level (CRUD)
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-14">
        {/* Hero Player Profile Section */}
        <section className="relative rounded-2xl border border-slate-800/90 bg-slate-900/50 backdrop-blur-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              {/* Custom Geometry Dash Cube Avatar (PNG) */}
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-300 to-amber-400 p-1 shadow-lg shadow-sky-500/20 shrink-0"
              >
                <div className="w-full h-full rounded-xl bg-slate-950 flex items-center justify-center p-1.5 border border-sky-400/40 overflow-hidden">
                  <img
                    src="/Icons/avatar.png"
                    alt={`${playerProfile.username} Cube Avatar`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/20">
                    [{playerProfile.clan}]
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-amber-300 bg-clip-text text-transparent">
                    {playerProfile.username}
                  </h1>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    Verified Profile
                  </Badge>
                </div>

                <p className="text-slate-400 text-sm md:text-base">
                  {playerProfile.title} • Global Leaderboard{" "}
                  <span className="text-slate-200 font-semibold">
                    {playerProfile.globalRank}
                  </span>{" "}
                  • Versi {playerProfile.version}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
                  <span>Account ID: #{playerProfile.accountId}</span>
                  <span>•</span>
                  <span>Sinkronisasi terakhir: {lastSynced}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grid 7 Statistik Utama Geometry Dash */}
        {(activeBar === "all" || activeBar === "stats") && (
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                Player Statistics Overview
              </h2>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Arahkan kursor ke kartu untuk melihat animasi Motion
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredStats.map((stat, idx) => {
                const customIconSrc = customIconMap[stat.id];
                const IconComponent = iconMap[stat.id] || Star;

                return (
                  <AnimatedCard key={stat.id} delay={idx * 0.06}>
                    <Card
                      className={`bg-slate-900/75 border-slate-800 text-slate-100 h-full flex flex-col justify-between transition-colors ${stat.borderHover}`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center p-1.5 ${stat.iconBg}`}
                          >
                            {customIconSrc ? (
                              <img
                                src={customIconSrc}
                                alt={stat.label}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <IconComponent
                                className={`w-5 h-5 ${stat.iconColor}`}
                              />
                            )}
                          </div>
                          <Badge
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-[11px]"
                          >
                            {stat.badge}
                          </Badge>
                        </div>
                        <CardDescription className="text-slate-400 font-medium text-sm">
                          {stat.label}
                        </CardDescription>
                        <CardTitle
                          className={`text-3xl font-extrabold tracking-tight ${stat.accentColor}`}
                        >
                          {stat.value.toLocaleString("en-US")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {stat.description}
                        </p>
                      </CardContent>
                    </Card>
                  </AnimatedCard>
                );
              })}
            </div>
          </section>
        )}

        {/* Fitur CRUD Progression Level */}
        {(activeBar === "all" || activeBar === "progress-crud") && (
          <ProgressionCrud />
        )}

        {/* Section Tambahan: Demon Breakdown & Recent Completions */}
        {(activeBar === "all" || activeBar === "stats") && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Distribusi 1,570 Demons */}
            <AnimatedCard delay={0.15}>
              <Card className="bg-slate-900/75 border-slate-800 text-slate-100 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <img
                        src="/Icons/demon.png"
                        alt="Demon"
                        className="w-5 h-5 object-contain"
                      />
                      Demon Difficulty Breakdown
                    </CardTitle>
                    <Badge className="bg-rose-500/15 text-rose-400 border-rose-500/30">
                      Total: 1,570 Demons
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-400">
                    Completed Demon Levels Distribution for{" "}
                    {playerProfile.username}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {demonBreakdown.map((item) => {
                    const percentage = Math.round(
                      (item.count / totalDemons) * 100
                    );
                    return (
                      <div key={item.tier} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-200">{item.tier}</span>
                          <span className="text-slate-400">
                            {item.count} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className={`h-full rounded-full ${item.color}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </AnimatedCard>

            {/* Riwayat Level Terbaru */}
            <AnimatedCard delay={0.25}>
              <Card className="bg-slate-900/75 border-slate-800 text-slate-100 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-400" />
                      Notable Completions
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="border-slate-700 text-slate-300"
                    >
                      100% Completed
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-400">
                    Record of recent notable level completions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentCompletions.map((item) => (
                    <div
                      key={item.level}
                      className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-slate-100 text-sm">
                          {item.level}{" "}
                          <span className="text-xs font-normal text-slate-400">
                            by {item.creator}
                          </span>
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.difficulty} • {item.attempts}
                        </p>
                      </div>
                      <Badge className="bg-sky-500/15 text-sky-300 border-sky-500/30 shrink-0">
                        {item.reward}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </AnimatedCard>
          </section>
        )}
      </main>
    </div>
  );
}