"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Highlighter,
  List,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  Search,
  Send,
  Sparkles,
  Star,
  StickyNote,
  Sun,
  Type,
  X,
} from "lucide-react";
import type {
  Chapter,
  FontFamily,
  HighlightItem,
  ReaderTheme,
  ReadingWidth,
} from "./Dashboard_Types.ts/Profile_Types/Library";
import { useAppearance } from "@/PROFILE_COMPONENTS/providers/settings.AppearanceProvider";
import { useReaderAppearancePreferences } from "@/PROFILE_COMPONENTS/providers/readerAppearancePreferences";

const CHAPTERS: Chapter[] = [
  {
    id: "ch-1",
    number: 1,
    title: "Foundations of Quantum Theory",
    startPage: 1,
    progress: 100,
    sections: [
      { id: "1.1", title: "Blackbody Radiation", page: 4 },
      { id: "1.2", title: "Planck's Quantum Hypothesis", page: 16 },
    ],
  },
  {
    id: "ch-2",
    number: 2,
    title: "Wave-Particle Duality",
    startPage: 29,
    progress: 65,
    sections: [
      { id: "2.1", title: "The Nature of Light", page: 42 },
      { id: "2.2", title: "De Broglie Wavelength", page: 58 },
    ],
  },
  {
    id: "ch-3",
    number: 3,
    title: "The Schrödinger Equation",
    startPage: 74,
    progress: 20,
    sections: [
      { id: "3.1", title: "Time-Dependent Formulation", page: 76 },
      { id: "3.2", title: "Probability Density", page: 91 },
    ],
  },
  {
    id: "ch-4",
    number: 4,
    title: "Quantum Superposition & Measurement",
    startPage: 112,
    progress: 0,
    sections: [{ id: "4.1", title: "Eigenstates and Observables", page: 115 }],
  },
  {
    id: "ch-5",
    number: 5,
    title: "Heisenberg Uncertainty Principle",
    startPage: 148,
    progress: 0,
    sections: [],
  },
  {
    id: "ch-6",
    number: 6,
    title: "Quantum Tunneling Phenomena",
    startPage: 184,
    progress: 0,
    sections: [],
  },
];

const INITIAL_HIGHLIGHTS: HighlightItem[] = [
  {
    id: "hl-1",
    text: "Light exhibits both wave-like interference and particle-like discrete energy packets depending on the experimental apparatus.",
    page: 42,
  },
  {
    id: "hl-2",
    text: "Photons carry quantized momentum inversely proportional to their wavelength.",
    page: 41,
  },
];

export default function FullPageReader() {
  const TOTAL_PAGES = 288;

  // Navigation & Layout State
  const [currentPage, setCurrentPage] = useState<number>(42);
  const [activeChapterId, setActiveChapterId] = useState<string>("ch-2");
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(
    () => new Set(["ch-2", "ch-3"]),
  );
  const [leftOpen, setLeftOpen] = useState<boolean>(true);
  const [rightOpen, setRightOpen] = useState<boolean>(true);

  // Mobile Drawer State
  const [mobileDrawer, setMobileDrawer] = useState<"toc" | "tools" | null>(
    null,
  );

  // Toolbar Popovers & Actions
  const [isBookmarked, setIsBookmarked] = useState<boolean>(true);
  const [bookmarkedPages, setBookmarkedPages] = useState<number[]>([
    18, 42, 76,
  ]);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [docSearchQuery, setDocSearchQuery] = useState<string>("");
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Reading Settings
  const { dark: globalDark } = useAppearance();
  const { preferences, updatePreferences } = useReaderAppearancePreferences();
  const {
    useGlobalAppearance,
    pageBackground: theme,
    fontSize,
    fontFamily,
    lineHeight,
    readingWidth,
  } = preferences;

  const setTheme = (pageBackground: ReaderTheme) =>
    updatePreferences({ pageBackground });
  const setFontFamily = (value: FontFamily) =>
    updatePreferences({ fontFamily: value });
  const setFontSize = (value: number) => updatePreferences({ fontSize: value });
  const setLineHeight = (value: number) =>
    updatePreferences({ lineHeight: value });
  const setReadingWidth = (value: ReadingWidth) =>
    updatePreferences({ readingWidth: value });

  // Text Selection & Study Tools
  const [selectedText, setSelectedText] = useState<string>(
    "The nature of light bridges classical electromagnetism and quantum mechanics. When observed through diffraction slits, electromagnetic radiation produces interference fringes characteristic of waves; yet in the photoelectric effect, energy is transferred in discrete quanta called photons.",
  );
  const [personalNote, setPersonalNote] = useState<string>(
    "Key distinction for midterm: interference demonstrates wave behavior, while threshold frequency in photoelectric emission confirms quantized photons.",
  );
  const [highlights, setHighlights] =
    useState<HighlightItem[]>(INITIAL_HIGHLIGHTS);
  const [aiResponse, setAiResponse] = useState<string | null>(
    "Summary: Light behaves as a continuous wave during propagation and interference, but interacts with matter as discrete energy packets (photons) proportional to frequency.",
  );

  const readerContainerRef = useRef<HTMLDivElement>(null);

  const progressPercent = useMemo(
    () =>
      Math.min(100, Math.max(1, Math.round((currentPage / TOTAL_PAGES) * 100))),
    [currentPage],
  );

  const toggleChapterExpand = (id: string) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleCurrentPageBookmark = () => {
    setIsBookmarked((prev) => {
      const nextState = !prev;
      setBookmarkedPages((pages) =>
        nextState
          ? Array.from(new Set([...pages, currentPage])).sort((a, b) => a - b)
          : pages.filter((p) => p !== currentPage),
      );
      return nextState;
    });
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      readerContainerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleTextSelection = () => {
    const selection = window.getSelection()?.toString().trim();
    if (selection && selection.length > 8) {
      setSelectedText(selection);
    }
  };

  const handleAddHighlight = () => {
    if (!selectedText) return;
    setHighlights((prev) => [
      { id: `hl-${Date.now()}`, text: selectedText, page: currentPage },
      ...prev,
    ]);
    if (!rightOpen) setRightOpen(true);
  };

  const handleAiAction = (mode: "ask" | "summary" | "explain") => {
    if (!rightOpen) setRightOpen(true);
    if (mode === "summary") {
      setAiResponse(
        "Chapter 2.1 Summary: Wave-particle duality reconciles Maxwell’s wave optics with Einstein’s photon model, establishing that observation context determines which property manifests.",
      );
    } else if (mode === "explain") {
      setAiResponse(
        "Plain-English Explanation: Think of light traveling like a ripple across water, but arriving at a detector like individual raindrops—each carrying a fixed packet of energy (E = hf).",
      );
    } else {
      setAiResponse(
        `Insight on selected passage: "${selectedText.slice(0, 72)}..." — This directly underpins de Broglie’s 1924 hypothesis extending duality to electrons and matter.`,
      );
    }
  };

  // Theme & Typography Style Mappings
  const themeClasses = {
    white: {
      shell: "bg-[#F4F8FA] text-[#0F2937]",
      bar: "bg-white border-slate-200/90 text-[#0F2937]",
      sidebar: "bg-[#F8FBFD] border-slate-200/80",
      canvas: "bg-white border-slate-200/80 text-[#0F2937]",
      muted: "text-slate-500",
      subtleCard: "bg-[#F4F8FA] border-slate-200/80",
    },
    sepia: {
      shell: "bg-[#EFECE4] text-[#242926]",
      bar: "bg-[#F7F4EC] border-[#DFD9CA] text-[#242926]",
      sidebar: "bg-[#F4F0E6] border-[#DFD9CA]",
      canvas: "bg-[#FAF7F0] border-[#DFD9CA] text-[#242926]",
      muted: "text-[#5F635B]",
      subtleCard: "bg-[#F2EEE4] border-[#DFD9CA]",
    },
    dark: {
      shell: "bg-[#0B151C] text-slate-100",
      bar: "bg-[#101E27] border-slate-800 text-slate-100",
      sidebar: "bg-[#0E1A22] border-slate-800",
      canvas: "bg-[#13232E] border-slate-800 text-slate-100",
      muted: "text-slate-400",
      subtleCard: "bg-[#0E1A22] border-slate-800",
    },
  }[theme];

  const fontFamilyStyles: Record<FontFamily, string> = {
    sans: "Arial, Helvetica, sans-serif",
    serif: 'Georgia, "Times New Roman", serif',
    verdana: "Verdana, Geneva, sans-serif",
  };

  const localPageColors = {
    white: {
      background: "#FFFFFF",
      text: "#1F2937",
      border: "#E2E8F0",
      highlight: "#EFF6FF",
      formula: "#F1F5F9",
    },
    sepia: {
      background: "#FAF7F0",
      text: "#242926",
      border: "#DFD9CA",
      highlight: "#ECE5D5",
      formula: "#EEE8DB",
    },
    dark: {
      background: "#13232E",
      text: "#F1F5F9",
      border: "#334155",
      highlight: "#203544",
      formula: "#203544",
    },
  }[theme];

  const readingCanvasStyle: React.CSSProperties = useGlobalAppearance
    ? {
        backgroundColor: "var(--card-bg)",
        color: "var(--text-primary)",
        borderColor: "var(--border-color)",
        colorScheme: globalDark ? "dark" : "light",
        fontFamily: fontFamilyStyles[fontFamily],
      }
    : {
        backgroundColor: localPageColors.background,
        color: localPageColors.text,
        borderColor: localPageColors.border,
        fontFamily: fontFamilyStyles[fontFamily],
      };

  const highlightedPassageStyle: React.CSSProperties = useGlobalAppearance
    ? {
        backgroundColor:
          "color-mix(in srgb, var(--accent-color) 12%, var(--card-bg))",
        color: "var(--text-primary)",
        borderLeftColor: "var(--accent-color)",
      }
    : {
        backgroundColor: localPageColors.highlight,
        color: localPageColors.text,
        borderLeftColor: localPageColors.border,
      };

  const widthClass = {
    narrow: "max-w-xl",
    medium: "max-w-2xl",
    wide: "max-w-4xl",
  }[readingWidth];

  return (
    <div
      ref={readerContainerRef}
      className={`flex h-screen flex-col overflow-hidden transition-colors duration-200 ${themeClasses.shell}`}
    >
      {/* 1. TOP TOOLBAR */}
      <header
        className={`relative z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b px-4 ${themeClasses.bar}`}
      >
        {/* Left: Back + Title & Author */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-transparent px-2.5 py-1.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-50/70"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to Library</span>
          </button>

          <div className="h-5 w-px bg-slate-200/80" />

          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold tracking-tight">
              Introduction to Quantum Physics
            </h1>
            <p className={`truncate text-xs ${themeClasses.muted}`}>
              Dr. Elena Vance
            </p>
          </div>
        </div>

        {/* Center/Right: Reader Action Controls */}
        <div className="flex items-center gap-1.5">
          {/* Bookmark */}
          <button
            type="button"
            onClick={toggleCurrentPageBookmark}
            aria-pressed={isBookmarked}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isBookmarked
                ? "border-amber-300/80 bg-amber-50/80 text-amber-800"
                : "border-slate-200/80 hover:bg-slate-100/70"
            }`}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-3.5 w-3.5 fill-amber-500 text-amber-600" />
            ) : (
              <Bookmark className="h-3.5 w-3.5" />
            )}
            <span className="hidden md:inline">
              {isBookmarked ? "Bookmarked" : "Bookmark"}
            </span>
          </button>

          {/* Table of Contents Toggle */}
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobileDrawer(mobileDrawer === "toc" ? null : "toc");
              } else {
                setLeftOpen((v) => !v);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              leftOpen
                ? "border-teal-700/30 bg-teal-50/70 text-teal-900"
                : "border-slate-200/80 hover:bg-slate-100/70"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Table of Contents</span>
          </button>

          {/* Search Within Document */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              searchOpen
                ? "border-teal-700/30 bg-teal-50/70 text-teal-900"
                : "border-slate-200/80 hover:bg-slate-100/70"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Search within</span>
          </button>

          {/* Font & Reading Settings */}
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              settingsOpen
                ? "border-teal-700/30 bg-teal-50/70 text-teal-900"
                : "border-slate-200/80 hover:bg-slate-100/70"
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Font Settings</span>
          </button>

          {/* Quick Theme Cycle */}
          <button
            type="button"
            onClick={() =>
              setTheme(
                theme === "white"
                  ? "sepia"
                  : theme === "sepia"
                    ? "dark"
                    : "white",
              )
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-slate-100/70"
          >
            <Sun className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">
              {theme === "sepia"
                ? "Warm Sepia"
                : theme === "white"
                  ? "White"
                  : "Dark"}
            </span>
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label="Toggle Fullscreen"
            className="hidden items-center gap-1.5 rounded-md border border-slate-200/80 px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-slate-100/70 sm:inline-flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden xl:inline">Fullscreen</span>
          </button>

          {/* Right Sidebar / Mobile Tools Trigger */}
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobileDrawer(mobileDrawer === "tools" ? null : "tools");
              } else {
                setRightOpen((v) => !v);
              }
            }}
            aria-label="Reading Tools"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200/80 px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-slate-100/70"
          >
            <Sparkles className="h-3.5 w-3.5 text-teal-700" />
            <span className="hidden md:inline">Tools</span>
            <MoreHorizontal className="h-3.5 w-3.5 lg:hidden" />
          </button>
        </div>

        {/* Search Within Document Bar */}
        {searchOpen && (
          <div
            className={`absolute right-4 top-16 z-40 flex w-80 items-center gap-2 rounded-lg border p-2 shadow-sm ${themeClasses.bar}`}
          >
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={docSearchQuery}
              onChange={(e) => setDocSearchQuery(e.target.value)}
              placeholder="Find in book (e.g., photon, wave)..."
              autoFocus
              className="w-full bg-transparent text-xs focus:outline-none"
            />
            {docSearchQuery && (
              <span className="whitespace-nowrap text-[11px] text-teal-700">
                3 matches
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setDocSearchQuery("");
              }}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* 4. READING SETTINGS PANEL */}
        {settingsOpen && (
          <div
            className={`absolute right-4 top-16 z-40 w-80 rounded-xl border p-4 shadow-sm ${themeClasses.bar}`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                Reading Preferences
              </span>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <label className="flex items-center justify-between gap-3 rounded-md border border-slate-200/80 p-2.5">
                <span>
                  <span className="block font-medium">
                    Use Global Appearance
                  </span>
                  <span className={`mt-0.5 block ${themeClasses.muted}`}>
                    Apply the app’s light or dark mode to the reading page only.
                  </span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={useGlobalAppearance}
                  onChange={(event) =>
                    updatePreferences({
                      useGlobalAppearance: event.target.checked,
                    })
                  }
                  aria-label="Use Global Appearance"
                  className="h-4 w-4 shrink-0 accent-teal-700"
                />
              </label>

              {/* Theme Selector */}
              <div>
                <label
                  className={`mb-1.5 block font-medium ${themeClasses.muted}`}
                >
                  Page Background
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "white", label: "White" },
                      { id: "sepia", label: "Warm Sepia" },
                      { id: "dark", label: "Dark" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      disabled={useGlobalAppearance}
                      className={`rounded-md border py-1.5 font-medium transition-colors ${
                        theme === item.id
                          ? "border-teal-700 bg-teal-800 text-white"
                          : "border-slate-200/80 hover:border-teal-700/40"
                      } ${useGlobalAppearance ? "cursor-not-allowed opacity-50" : ""}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {useGlobalAppearance && (
                  <p className={`mt-1.5 ${themeClasses.muted}`}>
                    Your saved page background returns when global appearance is
                    off.
                  </p>
                )}
              </div>

              {/* Font Family */}
              <div>
                <label
                  className={`mb-1.5 block font-medium ${themeClasses.muted}`}
                >
                  Typeface
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "sans", label: "Sans" },
                      { id: "serif", label: "Serif" },
                      { id: "verdana", label: "Verdana" },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontFamily(f.id)}
                      className={`rounded-md border py-1.5 font-medium transition-colors ${
                        fontFamily === f.id
                          ? "border-teal-700 bg-teal-50 text-teal-900"
                          : "border-slate-200/80"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <div className="mb-1 flex justify-between">
                  <span className={themeClasses.muted}>Font Size</span>
                  <span className="font-semibold">{fontSize}px</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFontSize(Math.max(14, fontSize - 1))}
                    className="flex-1 rounded border border-slate-200/80 py-1 font-medium hover:bg-slate-100/60"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize(Math.min(22, fontSize + 1))}
                    className="flex-1 rounded border border-slate-200/80 py-1 font-medium hover:bg-slate-100/60"
                  >
                    A+
                  </button>
                </div>
              </div>

              {/* Line Spacing */}
              <div>
                <div className="mb-1 flex justify-between">
                  <span className={themeClasses.muted}>Line Spacing</span>
                  <span className="font-semibold">{lineHeight.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[1.5, 1.75, 2.0].map((lh) => (
                    <button
                      key={lh}
                      type="button"
                      onClick={() => setLineHeight(lh)}
                      className={`rounded-md border py-1 font-medium ${
                        lineHeight === lh
                          ? "border-teal-700 bg-teal-50 text-teal-900"
                          : "border-slate-200/80"
                      }`}
                    >
                      {lh}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Reading Width */}
              <div>
                <label
                  className={`mb-1.5 block font-medium ${themeClasses.muted}`}
                >
                  Column Width
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["narrow", "medium", "wide"] as ReadingWidth[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setReadingWidth(w)}
                      className={`rounded-md border py-1 capitalize font-medium ${
                        readingWidth === w
                          ? "border-teal-700 bg-teal-50 text-teal-900"
                          : "border-slate-200/80"
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. THREE-COLUMN DESKTOP WORKSPACE */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* LEFT SIDEBAR: Table of Contents */}
        {leftOpen && (
          <aside
            aria-label="Table of Contents"
            className={`hidden w-72 shrink-0 flex-col border-r lg:flex ${themeClasses.sidebar}`}
          >
            {/* Book Metadata Header */}
            <div className="flex items-start gap-3 border-b border-slate-200/70 p-4">
              <div className="flex h-16 w-12 shrink-0 flex-col justify-between rounded border border-slate-700 bg-[#0F2937] p-1.5 text-white">
                <span className="text-[7px] uppercase tracking-wider text-sky-300">
                  Physics
                </span>
                <span className="text-[8px] font-semibold leading-tight">
                  Quantum Theory
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="line-clamp-2 text-xs font-semibold leading-snug">
                  Introduction to Quantum Physics
                </h2>
                <p className={`mt-0.5 text-[11px] ${themeClasses.muted}`}>
                  Dr. Elena Vance
                </p>
                <div className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-amber-600">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                  <span>288 Pages</span>
                </div>
              </div>
            </div>

            {/* Chapter Tree */}
            <div className="flex-1 space-y-1 overflow-y-auto p-3">
              <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Contents
              </div>

              {CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapterId;
                const isExpanded = expandedChapters.has(chapter.id);

                return (
                  <div key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveChapterId(chapter.id);
                        setCurrentPage(chapter.startPage);
                        toggleChapterExpand(chapter.id);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? "bg-[#125B66] font-medium text-white"
                          : "hover:bg-slate-200/50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-1.5">
                        {chapter.sections.length > 0 ? (
                          isExpanded ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          )
                        ) : (
                          <span className="w-3.5 shrink-0" />
                        )}
                        <span className="truncate">
                          Chapter {chapter.number}: {chapter.title}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={`text-[10px] ${
                            isActive ? "text-teal-100" : themeClasses.muted
                          }`}
                        >
                          p.{chapter.startPage}
                        </span>
                      </div>
                    </button>

                    {/* Expandable Subsections */}
                    {isExpanded && chapter.sections.length > 0 && (
                      <div className="ml-5 mt-1 space-y-0.5 border-l border-slate-300/70 pl-2.5">
                        {chapter.sections.map((sec) => (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                              setActiveChapterId(chapter.id);
                              setCurrentPage(sec.page);
                            }}
                            className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[11px] transition-colors ${
                              currentPage === sec.page
                                ? "bg-teal-50 font-semibold text-teal-900"
                                : `${themeClasses.muted} hover:text-teal-800`
                            }`}
                          >
                            <span className="truncate">
                              {sec.id} {sec.title}
                            </span>
                            <span className="ml-2 shrink-0 text-[10px]">
                              {sec.page}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* CENTER: Main Reading Area */}
        <main className="relative flex min-w-0 flex-1 flex-col overflow-y-auto px-4 py-6 sm:px-8">
          {/* Collapse / Expand Rail Buttons */}
          <button
            type="button"
            onClick={() => setLeftOpen((v) => !v)}
            aria-label={leftOpen ? "Collapse Contents" : "Expand Contents"}
            className="fixed left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-slate-200/90 bg-white p-1.5 text-slate-600 shadow-sm hover:text-teal-800 lg:inline-flex"
            style={{ left: leftOpen ? "17.25rem" : "0.75rem" }}
          >
            {leftOpen ? (
              <ChevronLeft className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setRightOpen((v) => !v)}
            aria-label={rightOpen ? "Collapse Tools" : "Expand Tools"}
            className="fixed right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-slate-200/90 bg-white p-1.5 text-slate-600 shadow-sm hover:text-teal-800 lg:inline-flex"
            style={{ right: rightOpen ? "19.25rem" : "0.75rem" }}
          >
            {rightOpen ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Page Canvas */}
          <article
            onMouseUp={handleTextSelection}
            style={readingCanvasStyle}
            className={`mx-auto flex w-full flex-1 flex-col justify-between rounded-xl border px-6 py-10 sm:px-12 sm:py-12 ${widthClass} ${themeClasses.canvas}`}
          >
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-teal-700">
                Chapter 2 · Quantum Optics
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Chapter 2: Wave-Particle Duality
              </h2>

              <p
                style={{ fontSize: `${fontSize}px`, lineHeight }}
                className="mt-6 opacity-90"
              >
                At the turn of the twentieth century, classical physics faced a
                fundamental contradiction. While Maxwell’s equations described
                electromagnetic radiation as continuous transverse waves capable
                of diffraction and interference, experimental observations of
                blackbody radiation and the photoelectric effect demanded a
                discrete, particle-like model of energy exchange.
              </p>

              {/* Section Header + Floating Selection Toolbar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight">
                  2.1 The Nature of Light
                </h3>

                <div
                  style={{
                    backgroundColor: useGlobalAppearance
                      ? "var(--card-bg)"
                      : localPageColors.formula,
                    color: useGlobalAppearance
                      ? "var(--text-primary)"
                      : localPageColors.text,
                    borderColor: useGlobalAppearance
                      ? "var(--border-color)"
                      : localPageColors.border,
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border px-1.5 py-1 text-xs font-medium shadow-sm"
                >
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-amber-50 hover:text-amber-800"
                  >
                    <Highlighter className="h-3 w-3 text-amber-500" />
                    Highlight
                  </button>
                  <span className="h-3.5 w-px bg-slate-200" />
                  <button
                    type="button"
                    onClick={() => setRightOpen(true)}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-slate-100"
                  >
                    <StickyNote className="h-3 w-3 text-teal-700" />
                    Notes
                  </button>
                  <span className="h-3.5 w-px bg-slate-200" />
                  <button
                    type="button"
                    onClick={() => handleAiAction("ask")}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-teal-800 hover:bg-teal-50"
                  >
                    <Sparkles className="h-3 w-3" />
                    Ask AI
                  </button>
                </div>
              </div>

              {/* Active Highlighted Passage */}
              <p
                style={{
                  fontSize: `${fontSize}px`,
                  lineHeight,
                  ...highlightedPassageStyle,
                }}
                className="mt-3 rounded-md border-l-2 px-3 py-2"
              >
                The nature of light bridges classical electromagnetism and
                quantum mechanics. When observed through diffraction slits,
                electromagnetic radiation produces interference fringes
                characteristic of waves; yet in the photoelectric effect, energy
                is transferred in discrete quanta called photons.
              </p>

              <p
                style={{ fontSize: `${fontSize}px`, lineHeight }}
                className="mt-5 opacity-90"
              >
                Albert Einstein proposed in 1905 that each photon carries an
                energy directly proportional to its oscillation frequency,
                expressed as{" "}
                <span
                  style={{
                    backgroundColor: useGlobalAppearance
                      ? "var(--border-color)"
                      : localPageColors.formula,
                    color: useGlobalAppearance
                      ? "var(--text-primary)"
                      : localPageColors.text,
                  }}
                  className="rounded px-1.5 py-0.5 font-mono text-sm"
                >
                  E = hν
                </span>
                , where <em>h</em> denotes Planck’s constant. Increasing the
                intensity of incident light increases the number of photons
                arriving per second, whereas increasing frequency raises the
                energy of each individual quantum.
              </p>

              <p
                style={{ fontSize: `${fontSize}px`, lineHeight }}
                className="mt-5 opacity-90"
              >
                Consequently, electrons are ejected from a metallic surface only
                when the incident frequency exceeds a material-specific
                threshold, regardless of how bright the light source becomes.
              </p>
            </div>

            {/* Page Footer Controls */}
            <div className="mt-10 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded px-2 py-1 font-medium text-teal-800 hover:bg-teal-50/80"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </button>

              <span className={`font-medium ${themeClasses.muted}`}>
                Page {currentPage}
              </span>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))
                }
                className="inline-flex items-center gap-1 rounded px-2 py-1 font-medium text-teal-800 hover:bg-teal-50/80"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        </main>

        {/* RIGHT SIDEBAR: Reading Tools */}
        {rightOpen && (
          <aside
            aria-label="Reading Tools"
            className={`hidden w-80 shrink-0 flex-col gap-4 overflow-y-auto border-l p-4 lg:flex ${themeClasses.sidebar}`}
          >
            {/* AI Assistant */}
            <section
              className={`rounded-lg border p-3.5 ${themeClasses.canvas}`}
            >
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                <Send className="h-3.5 w-3.5" />
                <span>AI Assistant</span>
              </div>

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleAiAction("ask")}
                  className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors hover:border-teal-700/50 ${themeClasses.subtleCard}`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>Ask AI about selected text</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAiAction("summary")}
                  className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors hover:border-teal-700/50 ${themeClasses.subtleCard}`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>Generate Summary</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAiAction("explain")}
                  className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors hover:border-teal-700/50 ${themeClasses.subtleCard}`}
                >
                  <List className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>Explain This Paragraph</span>
                </button>
              </div>

              {aiResponse && (
                <div
                  className={`mt-3 rounded-md border p-2.5 text-xs leading-relaxed ${themeClasses.subtleCard}`}
                >
                  {aiResponse}
                </div>
              )}
            </section>

            {/* Personal Notes */}
            <section
              className={`rounded-lg border p-3.5 ${themeClasses.canvas}`}
            >
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
                <StickyNote className="h-3.5 w-3.5 text-amber-500" />
                <span>Personal Notes</span>
              </div>
              <textarea
                rows={3}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder="Write a study note for this page..."
                className={`w-full resize-none rounded-md border p-2 text-xs leading-relaxed focus:border-teal-700 focus:outline-none ${themeClasses.subtleCard}`}
              />
            </section>

            {/* Bookmarks */}
            <section
              className={`rounded-lg border p-3.5 ${themeClasses.canvas}`}
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <Bookmark className="h-3.5 w-3.5 text-teal-700" />
                  Bookmarks
                </span>
                <span className={`text-[11px] ${themeClasses.muted}`}>
                  {bookmarkedPages.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {bookmarkedPages.map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                      currentPage === page
                        ? "border-teal-700 bg-teal-800 text-white"
                        : `${themeClasses.subtleCard} hover:border-teal-700/50`
                    }`}
                  >
                    Page {page}
                  </button>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section
              className={`rounded-lg border p-3.5 ${themeClasses.canvas}`}
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                  Highlights
                </span>
                <span className={`text-[11px] ${themeClasses.muted}`}>
                  {highlights.length}
                </span>
              </div>
              <div className="space-y-2">
                {highlights.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentPage(item.page)}
                    className={`block w-full rounded-md border p-2 text-left text-[11px] leading-relaxed transition-colors hover:border-teal-700/50 ${themeClasses.subtleCard}`}
                  >
                    <p className="line-clamp-3">{item.text}</p>
                    <span className="mt-1 block text-[10px] font-medium text-teal-700">
                      Page {item.page}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </aside>
        )}
      </div>

      {/* 3. BOTTOM READING NAVIGATION */}
      <footer
        className={`z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-t px-4 ${themeClasses.bar}`}
      >
        <button
          type="button"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage <= 1}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#125B66] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0E4952] disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Previous page</span>
        </button>

        {/* Page Counter + Progress Bar */}
        <div className="flex flex-1 items-center justify-center gap-4">
          <div className="hidden items-center gap-4 text-xs sm:flex">
            <div>
              <span className={`block text-[10px] ${themeClasses.muted}`}>
                Current page
              </span>
              <span className="font-semibold">{currentPage}</span>
            </div>
            <div>
              <span className={`block text-[10px] ${themeClasses.muted}`}>
                Total pages
              </span>
              <span className="font-semibold">{TOTAL_PAGES}</span>
            </div>
          </div>

          <div className="flex max-w-md flex-1 items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-lindear
                -to-r from-[#125B66] to-amber-500 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-amber-700">
              {progressPercent}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className={`hidden text-xs xl:inline ${themeClasses.muted}`}>
            Continue reading · Ch. 2
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))}
            disabled={currentPage >= TOTAL_PAGES}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#125B66] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0E4952] disabled:opacity-40"
          >
            <span>Next page</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {/* 6. MOBILE BOTTOM SHEET / DRAWER */}
      {mobileDrawer && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/40 lg:hidden">
          <div
            className={`max-h-[75vh] overflow-y-auto rounded-t-2xl border-t p-4 ${themeClasses.bar}`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                {mobileDrawer === "toc" ? "Table of Contents" : "Reading Tools"}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawer(null)}
                className="rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mobileDrawer === "toc" ? (
              <div className="space-y-1.5">
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChapterId(ch.id);
                      setCurrentPage(ch.startPage);
                      setMobileDrawer(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs ${
                      ch.id === activeChapterId
                        ? "bg-[#125B66] font-medium text-white"
                        : themeClasses.subtleCard
                    }`}
                  >
                    <span>
                      Chapter {ch.number}: {ch.title}
                    </span>
                    <span>p.{ch.startPage}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleAiAction("ask")}
                    className="rounded-md border border-slate-200 p-2 text-xs font-medium"
                  >
                    Ask AI
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAiAction("summary")}
                    className="rounded-md border border-slate-200 p-2 text-xs font-medium"
                  >
                    Summary
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAiAction("explain")}
                    className="rounded-md border border-slate-200 p-2 text-xs font-medium"
                  >
                    Explain
                  </button>
                </div>
                {aiResponse && (
                  <p
                    className={`rounded-md border p-2.5 text-xs ${themeClasses.subtleCard}`}
                  >
                    {aiResponse}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
