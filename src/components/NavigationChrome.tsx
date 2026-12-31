"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Feather,
  Heart,
  Home,
  Images,
  Lock,
  Music,
  Pause,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import { getCountdownBreakdown } from "@/lib/dates";
import { useExperience } from "./ExperienceProvider";

const ALL_CHAPTERS = [
  { path: "/welcome", label: "Welcome", short: "Home", icon: Home },
  { path: "/2026", label: "2026", short: "2026", icon: Sparkles },
  { path: "/memories", label: "Memories", short: "Gallery", icon: Images },
  { path: "/my-words", label: "Our Story", short: "Our Story", icon: Heart },
  { path: "/countdown", label: "Countdown", short: "Countdown", icon: Clock },
  { path: "/celebration", label: "2027", short: "2027", icon: Sparkles },
  { path: "/signature", label: "Signature", short: "Signature", icon: Feather },
  { path: "/feedback", label: "Feedback", short: "Feedback", icon: Star },
] as const;

function NavigationChromeInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { bundle, isAdminSession, isPlaying, ensureMusicStarted, toggleMusic, currentTrack, navigateWithWarp } =
    useExperience();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const isAdminViewParam = searchParams.get("adminView") === "1";

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const celeb = bundle.content.celebration;
  const countdownReached = getCountdownBreakdown(
    celeb.targetIso,
    celeb.timezone || "Asia/Kolkata",
    nowMs
  ).reached;
  const activeAdminView = isAdminSession && isAdminViewParam;
  const is2027Unlocked = countdownReached || activeAdminView;

  const formatTarget = (path: string) =>
    activeAdminView &&
    (path === "/celebration" || path === "/signature" || path === "/feedback")
      ? `${path}?adminView=1`
      : path;

  const chapters = is2027Unlocked
    ? ALL_CHAPTERS
    : ALL_CHAPTERS.filter(
        (c) => c.path !== "/celebration" && c.path !== "/signature" && c.path !== "/feedback"
      );

  const currentIdx = chapters.findIndex((c) => pathname === c.path);
  const activeIndex = currentIdx === -1 ? 0 : currentIdx;
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;
  const progressPct = ((activeIndex + 1) / chapters.length) * 100;

  return (
    <>
      {/* Top Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-8">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/welcome"
            className="cinematic-glass group flex items-center gap-2.5 rounded-full px-4 py-2 text-xs tracking-[0.2em] text-amber-100/90 uppercase transition hover:border-amber-300/50"
          >
            <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(246,230,180,0.9)]" />
            <span className="hidden sm:inline font-display">Kanmani · 2026 → 2027</span>
            <span className="sm:hidden font-display">2026 → 2027</span>
          </Link>

          {activeAdminView && (
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1.5 text-[11px] font-medium tracking-wider text-amber-100 backdrop-blur-md hover:bg-amber-400/30"
            >
              <Eye className="h-3.5 w-3.5" />
              Admin 2027 View · Back to Admin
            </Link>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {bundle.content.music.enabled && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isPlaying ? "Pause background music" : "Play background music"}
              className="cinematic-glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-amber-100/90 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 text-amber-300" />
              ) : (
                <Play className="h-3.5 w-3.5 text-amber-300" />
              )}
              <Music className="h-3.5 w-3.5 opacity-75" />
              <span className="hidden md:inline max-w-[140px] truncate">
                {isPlaying
                  ? currentTrack?.title ?? "Midnight Felt Piano"
                  : "Play Music"}
              </span>
            </button>
          )}

          <Link
            href="/admin"
            title="Administrator Panel"
            aria-label="Administrator Panel"
            className="cinematic-glass flex h-9 w-9 items-center justify-center rounded-full text-slate-300/80 transition hover:border-amber-300/50 hover:text-amber-200"
          >
            <Lock className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Bottom Floating Navigation Dock + Discreet Chapter Progress */}
      <nav
        aria-label="Story navigation"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-2 px-3 pb-4 sm:pb-6"
      >
        <div className="pointer-events-auto cinematic-glass flex max-w-[calc(100vw-1rem)] items-center gap-1 rounded-full px-1.5 py-1.5 sm:max-w-full sm:gap-2 sm:px-3 sm:py-2">
          {/* Previous Page */}
          {prevChapter ? (
            <button
              type="button"
              onClick={() => {
                ensureMusicStarted();
                navigateWithWarp(formatTarget(prevChapter.path));
              }}
              aria-label={`Previous: ${prevChapter.label}`}
              className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-slate-300 transition hover:bg-white/10 hover:text-amber-200"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden lg:inline">Prev</span>
            </button>
          ) : (
            <span className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-slate-600 cursor-not-allowed">
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden lg:inline">Prev</span>
            </span>
          )}

          {/* Core Route Links */}
          <div className="flex items-center gap-0.5 overflow-x-auto sm:gap-1">
            {chapters.map((chapter, idx) => {
              const Icon = chapter.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.path}
                  type="button"
                  onClick={() => {
                    if (
                      chapter.path === "/2026" ||
                      chapter.path === "/my-words" ||
                      pathname === "/welcome" ||
                      pathname === "/2026"
                    ) {
                      ensureMusicStarted();
                    }
                    navigateWithWarp(formatTarget(chapter.path));
                  }}
                  className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] sm:px-3 sm:text-xs transition ${
                    isActive
                      ? "bg-gradient-to-r from-amber-400/25 via-amber-300/20 to-amber-500/25 text-amber-100 border border-amber-300/45 shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                      : "text-slate-300/80 hover:bg-white/5 hover:text-amber-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className={isActive ? "inline" : "hidden sm:inline"}>
                    {chapter.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Next Page */}
          {nextChapter ? (
            <button
              type="button"
              onClick={() => {
                if (pathname === "/welcome" || pathname === "/2026") {
                  ensureMusicStarted();
                }
                navigateWithWarp(formatTarget(nextChapter.path));
              }}
              aria-label={`Next: ${nextChapter.label}`}
              className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-amber-200 transition hover:bg-amber-400/15"
            >
              <span className="hidden lg:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-slate-600 cursor-not-allowed">
              <span className="hidden lg:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </span>
          )}
        </div>

        {/* Discreet Chapter Progress Indicator */}
        <div className="flex items-center gap-3 text-[10px] tracking-[0.25em] text-amber-100/60 uppercase">
          <span>
            Chapter 0{activeIndex + 1} / 0{chapters.length}
          </span>
          <div className="h-[2px] w-24 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-200 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </nav>
    </>
  );
}

export function NavigationChrome() {
  return (
    <Suspense fallback={null}>
      <NavigationChromeInner />
    </Suspense>
  );
}
