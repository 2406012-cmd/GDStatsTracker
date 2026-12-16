"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  User,
  Activity,
  Layers,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type DemonDifficulty =
  | "Easy Demon"
  | "Medium Demon"
  | "Hard Demon"
  | "Insane Demon"
  | "Extreme Demon";

export type ProgressStatus = "Progressing" | "Dropped";

export interface LevelProgressItem {
  id: string;
  levelName: string;
  creator: string;
  difficulty: DemonDifficulty;
  progress: number;
  status: ProgressStatus;
}

const DEMON_DIFFICULTIES: DemonDifficulty[] = [
  "Easy Demon",
  "Medium Demon",
  "Hard Demon",
  "Insane Demon",
  "Extreme Demon",
];

// Mapping gambar PNG Demon dari folder public/Icons/
const demonIconMap: Record<DemonDifficulty, string> = {
  "Easy Demon": "/Icons/easy-demon.png",
  "Medium Demon": "/Icons/medium-demon.png",
  "Hard Demon": "/Icons/hard-demon.png",
  "Insane Demon": "/Icons/insane-demon.png",
  "Extreme Demon": "/Icons/extreme-demon.png",
};

const difficultyStyles: Record<
  DemonDifficulty,
  { badge: string; bar: string }
> = {
  "Easy Demon": {
    badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    bar: "bg-purple-400",
  },
  "Medium Demon": {
    badge: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
    bar: "bg-fuchsia-400",
  },
  "Hard Demon": {
    badge: "bg-red-500/15 text-red-300 border-red-500/30",
    bar: "bg-red-500",
  },
  "Insane Demon": {
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    bar: "bg-rose-500",
  },
  "Extreme Demon": {
    badge: "bg-red-600/20 text-red-400 border-red-500/40",
    bar: "bg-red-600",
  },
};

const initialProgressList: LevelProgressItem[] = [
  {
    id: "prog-1",
    levelName: "Tartarus",
    creator: "Riot & More",
    difficulty: "Extreme Demon",
    progress: 68,
    status: "Progressing",
  },
  {
    id: "prog-2",
    levelName: "Sonic Wave",
    creator: "Cyclic",
    difficulty: "Extreme Demon",
    progress: 84,
    status: "Progressing",
  },
  {
    id: "prog-3",
    levelName: "Hi",
    creator: "KrmaL",
    difficulty: "Insane Demon",
    progress: 42,
    status: "Dropped",
  },
];

const STORAGE_KEY = "gdskyhigh_level_progress_v1";

export function ProgressionCrud() {
  const [items, setItems] = useState<LevelProgressItem[]>(initialProgressList);
  const [isLoaded, setIsLoaded] = useState(false);

  // State Form (Create & Update)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [levelName, setLevelName] = useState("");
  const [creator, setCreator] = useState("");
  const [difficulty, setDifficulty] =
    useState<DemonDifficulty>("Extreme Demon");
  const [progress, setProgress] = useState<number>(0);
  const [status, setStatus] = useState<ProgressStatus>("Progressing");

  // Filter status di daftar
  const [statusFilter, setStatusFilter] = useState<"All" | ProgressStatus>(
    "All"
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // Gunakan data default jika localStorage tidak tersedia
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan jika penyimpanan penuh
    }
  }, [items, isLoaded]);

  const resetForm = () => {
    setEditingId(null);
    setLevelName("");
    setCreator("");
    setDifficulty("Extreme Demon");
    setProgress(0);
    setStatus("Progressing");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!levelName.trim() || !creator.trim()) return;

    const clampedProgress = Math.min(100, Math.max(0, Number(progress) || 0));

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                levelName: levelName.trim(),
                creator: creator.trim(),
                difficulty,
                progress: clampedProgress,
                status,
              }
            : item
        )
      );
    } else {
      const newItem: LevelProgressItem = {
        id: `prog-${Date.now()}`,
        levelName: levelName.trim(),
        creator: creator.trim(),
        difficulty,
        progress: clampedProgress,
        status,
      };
      setItems((prev) => [newItem, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (item: LevelProgressItem) => {
    setEditingId(item.id);
    setLevelName(item.levelName);
    setCreator(item.creator);
    setDifficulty(item.difficulty);
    setProgress(item.progress);
    setStatus(item.status);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  const handleToggleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Progressing" ? "Dropped" : "Progressing",
            }
          : item
      )
    );
  };

  const filteredItems =
    statusFilter === "All"
      ? items
      : items.filter((item) => item.status === statusFilter);

  return (
    <section id="progress-level-section" className="space-y-5">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" />
            Demon Level Progress Tracker
          </h2>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Kelola daftar Demon yang sedang dikerjakan atau dihentikan (CRUD).
          </p>
        </div>

        {/* Filter Status Bar */}
        <div className="flex items-center gap-2">
          {(["All", "Progressing", "Dropped"] as const).map((tab) => (
            <Button
              key={tab}
              type="button"
              size="sm"
              variant={statusFilter === tab ? "default" : "outline"}
              onClick={() => setStatusFilter(tab)}
              className={
                statusFilter === tab
                  ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                  : "border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"
              }
            >
              {tab === "All" ? `Semua (${items.length})` : tab}
            </Button>
          ))}
        </div>
      </div>

      {/* Form Input Create / Update */}
      <Card className="bg-slate-900/75 border-slate-800 text-slate-100">
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            {editingId ? (
              <>
                <Pencil className="w-4 h-4 text-amber-400" />
                Edit Progress Level
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-sky-400" />
                Tambah Target Progress Level Baru
              </>
            )}
          </CardTitle>
          <CardDescription className="text-xs text-slate-400">
            Isi detail level, kreator, tingkat Demon, persentase capaian, dan
            statusnya.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            {/* Nama Level */}
            <div className="lg:col-span-3 space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Nama Level
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Bloodlust"
                value={levelName}
                onChange={(e) => setLevelName(e.target.value)}
                className="w-full h-9 px-3 rounded-md bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Kreator Level */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Kreator Level
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Knobbelboy"
                value={creator}
                onChange={(e) => setCreator(e.target.value)}
                className="w-full h-9 px-3 rounded-md bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Difficulty Demon + Pratinjau Ikon PNG */}
            <div className="lg:col-span-3 space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Difficulty Demon
              </label>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-md bg-slate-950 border border-slate-700 flex items-center justify-center p-1 shrink-0">
                  <img
                    src={demonIconMap[difficulty]}
                    alt={difficulty}
                    className="w-full h-full object-contain"
                  />
                </div>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as DemonDifficulty)
                  }
                  className="w-full h-9 px-3 rounded-md bg-slate-950 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-500"
                >
                  {DEMON_DIFFICULTIES.map((diff) => (
                    <option key={diff} value={diff}>
                      {diff}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Persenan Progress Level */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Progress (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                required
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full h-9 px-3 rounded-md bg-slate-950 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Status Progress Level */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProgressStatus)}
                className="w-full h-9 px-3 rounded-md bg-slate-950 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-sky-500"
              >
                <option value="Progressing">Progressing</option>
                <option value="Dropped">Dropped</option>
              </select>
            </div>

            {/* Tombol Submit & Batal */}
            <div className="sm:col-span-2 lg:col-span-12 flex flex-wrap justify-end gap-2 pt-1">
              {editingId && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={resetForm}
                  className="border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                >
                  <X className="w-4 h-4 mr-1.5" />
                  Batal Edit
                </Button>
              )}
              <Button
                type="submit"
                size="sm"
                className={
                  editingId
                    ? "bg-amber-400 hover:bg-amber-500 text-slate-950 font-semibold"
                    : "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                }
              >
                {editingId ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5" />
                    Simpan Perubahan
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-1.5" />
                    Tambah Level
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Daftar Progress Level */}
      {filteredItems.length === 0 ? (
        <Card className="bg-slate-900/50 border-slate-800 border-dashed text-center py-10">
          <p className="text-sm text-slate-400">
            Belum ada data progress level pada kategori ini.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const style = difficultyStyles[item.difficulty];
              const isProgressing = item.status === "Progressing";

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card className="bg-slate-900/75 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-slate-700 transition-colors">
                    <CardHeader className="pb-3 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="outline"
                          className={`${style.badge} flex items-center gap-1.5 py-0.5`}
                        >
                          <img
                            src={demonIconMap[item.difficulty]}
                            alt={item.difficulty}
                            className="w-4 h-4 object-contain"
                          />
                          {item.difficulty}
                        </Badge>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(item.id)}
                          title="Klik untuk ubah status"
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${
                            isProgressing
                              ? "bg-sky-500/15 text-sky-300 border-sky-500/30 hover:bg-sky-500/25"
                              : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                          }`}
                        >
                          <Activity className="w-3 h-3" />
                          {item.status}
                        </button>
                      </div>

                      {/* Nama Level + Ikon Demon Besar */}
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center p-1.5 shrink-0">
                          <img
                            src={demonIconMap[item.difficulty]}
                            alt={item.difficulty}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <CardTitle className="text-lg font-bold text-white truncate">
                            {item.levelName}
                          </CardTitle>
                          <CardDescription className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <User className="w-3 h-3 shrink-0" />
                            <span className="truncate">by {item.creator}</span>
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Progress Bar */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-400">Capaian Best</span>
                          <span className="text-slate-100 font-bold">
                            {item.progress}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.progress}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              isProgressing ? style.bar : "bg-slate-500"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Tombol Aksi Edit & Hapus */}
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEdit(item)}
                          className="h-8 px-2.5 text-xs text-amber-300 hover:text-amber-200 hover:bg-amber-500/10"
                        >
                          <Pencil className="w-3.5 h-3.5 mr-1" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(item.id)}
                          className="h-8 px-2.5 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-1" />
                          Hapus
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}