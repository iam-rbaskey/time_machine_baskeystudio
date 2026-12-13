"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CompareSplitIcon,
  GalleryGridIcon,
  SearchIcon,
  StoryViewIcon,
} from "@/src/components/Icons";

const ComparisonDrawer = dynamic(
  () =>
    import("@/src/components/ComparisonDrawer").then(
      (mod) => mod.ComparisonDrawer,
    ),
  { ssr: false },
);
import {
  ScrollDepthReveal,
  Tilt3DFrame,
} from "@/src/components/MotionPrimitives";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import { ReleaseSelectDropdown } from "@/src/components/ReleaseSelectDropdown";
import { SpecimenDossier } from "@/src/components/SpecimenDossier";
import {
  CHANGELOG_CATEGORIES,
  CHANGELOG_CATEGORY_LABELS,
  extractReleaseYear,
  filterVersions,
  getAdjacentVersions,
  getOSAccentClasses,
  getVersionBadgeLabel,
  getVersionShortName,
  getVersionSpecValue,
  type SortOrder,
} from "@/src/lib/archive";
import type { ChangelogCategory, OSCatalog, OSVersion } from "@/src/types/os";

interface TimelineWorkbenchProps {
  catalog: OSCatalog<string>;
}

type ViewMode = "story" | "gallery";

export function TimelineWorkbench({ catalog }: TimelineWorkbenchProps) {
  const [query, setQuery] = useState("");
  const [eraFilter, setEraFilter] = useState<string>("ALL");
  const [trackFilter, setTrackFilter] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [viewMode, setViewMode] = useState<ViewMode>("story");
  const [changelogFilter, setChangelogFilter] = useState<
    ChangelogCategory | "ALL"
  >("ALL");
  const [selectedId, setSelectedId] = useState<string>(
    catalog.versions[0]?.id ?? "",
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const stripScrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const didMountScrollRef = useRef(false);

  const accent = getOSAccentClasses(catalog.slug);
  const accentText = accent.text;
  const accentBg = accent.bg;
  const accentSoft = accent.soft;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlVersion = params.get("v");
    if (
      urlVersion &&
      catalog.versions.some((version) => version.id === urlVersion)
    ) {
      setSelectedId(urlVersion);
    }
    didMountScrollRef.current = true;
  }, [catalog.versions]);

  const chronologicalIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    catalog.versions.forEach((version, idx) => {
      map.set(version.id, idx);
    });
    return map;
  }, [catalog.versions]);

  const eraLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    catalog.eras.forEach((era) => {
      map.set(era.id, era.label);
    });
    return map;
  }, [catalog.eras]);

  const filteredVersions = useMemo(
    () =>
      filterVersions(
        catalog.versions,
        query,
        eraFilter,
        sortOrder,
        trackFilter,
      ),
    [catalog.versions, query, eraFilter, sortOrder, trackFilter],
  );

  const activeVersion: OSVersion<string> | undefined = useMemo(() => {
    const directMatch = filteredVersions.find((item) => item.id === selectedId);
    return directMatch ?? filteredVersions[0];
  }, [filteredVersions, selectedId]);

  useEffect(() => {
    if (!didMountScrollRef.current || !activeVersion) {
      return;
    }

    const url = new URL(window.location.href);
    if (url.searchParams.get("v") !== activeVersion.id) {
      url.searchParams.set("v", activeVersion.id);
      window.history.replaceState(null, "", url.toString());
    }
  }, [activeVersion]);

  const didRibbonScrollRef = useRef(false);
  useEffect(() => {
    if (viewMode !== "story" || !activeVersion) return;
    const container = stripScrollRef.current;
    const activeButton = cardRefs.current.get(activeVersion.id);
    if (!container || !activeButton) return;

    const targetLeft =
      activeButton.offsetLeft -
      (container.clientWidth - activeButton.offsetWidth) / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: didRibbonScrollRef.current ? "smooth" : "auto",
    });
    didRibbonScrollRef.current = true;
  }, [activeVersion, viewMode]);

  const { prev, next } = useMemo(
    () =>
      activeVersion
        ? getAdjacentVersions(filteredVersions, activeVersion.id)
        : { prev: null, next: null, index: -1, total: 0 },
    [filteredVersions, activeVersion],
  );

  const visibleChangelog = useMemo(() => {
    if (!activeVersion) return [];
    if (changelogFilter === "ALL") return activeVersion.changelog;
    return activeVersion.changelog.filter(
      (item) => item.category === changelogFilter,
    );
  }, [activeVersion, changelogFilter]);

  const handleToggleCompare = useCallback((id: string) => {
    setCompareIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }
      if (current.length < 2) {
        return [...current, id];
      }
      return [current[1], id];
    });
  }, []);

  const resolvedComparePair = useMemo((): [string, string] => {
    const fallbackFirst = catalog.versions[0]?.id ?? "";
    const fallbackLast =
      catalog.versions[catalog.versions.length - 1]?.id ?? fallbackFirst;

    if (compareIds.length >= 2) {
      return [compareIds[0], compareIds[1]];
    }

    if (compareIds.length === 1) {
      const only = compareIds[0];
      const partner =
        activeVersion && activeVersion.id !== only
          ? activeVersion.id
          : only !== fallbackFirst
            ? fallbackFirst
            : fallbackLast;
      return [only, partner];
    }

    const current = activeVersion?.id ?? fallbackLast;
    const baseline = current !== fallbackFirst ? fallbackFirst : fallbackLast;
    return [baseline, current];
  }, [compareIds, catalog.versions, activeVersion]);

  const handleOpenCompare = useCallback(() => {
    setCompareIds((current) => {
      if (current.length >= 2) return current;
      return resolvedComparePair;
    });
    setIsCompareOpen(true);
  }, [resolvedComparePair]);

  const handleOpenPairCompare = useCallback((firstId: string, secondId: string) => {
    setCompareIds([firstId, secondId]);
    setIsCompareOpen(true);
  }, []);

  const handleResetFilters = useCallback(() => {
    setQuery("");
    setEraFilter("ALL");
    setTrackFilter("ALL");
    setChangelogFilter("ALL");
  }, []);

  const scrollRibbonBy = useCallback((direction: "left" | "right") => {
    const container = stripScrollRef.current;
    if (!container) return;
    const distance = direction === "left" ? -420 : 420;
    container.scrollBy({ left: distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTextInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT";

      if (event.key === "Escape") {
        if (isCompareOpen) {
          setIsCompareOpen(false);
          return;
        }
        if (isTextInput && target === searchInputRef.current) {
          if (query) {
            setQuery("");
          } else {
            searchInputRef.current?.blur();
          }
          return;
        }
      }

      if (isTextInput || event.metaKey || event.ctrlKey || event.altKey || isCompareOpen) {
        return;
      }

      if (event.key === "ArrowRight" && next) {
        event.preventDefault();
        setSelectedId(next.id);
      } else if (event.key === "ArrowLeft" && prev) {
        event.preventDefault();
        setSelectedId(prev.id);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCompareOpen, next, prev, query]);

  const activeEraMeta =
    eraFilter !== "ALL"
      ? catalog.eras.find((era) => era.id === eraFilter)
      : undefined;

  const isActiveQueued = activeVersion
    ? compareIds.includes(activeVersion.id)
    : false;

  const activeSpecimenNumber = activeVersion
    ? (chronologicalIndexMap.get(activeVersion.id) ?? 0) + 1
    : 1;

  const firstRelease = catalog.versions[0];
  const latestRelease = catalog.versions[catalog.versions.length - 1];

  return (
    <div className="flex w-full flex-1 flex-col bg-canvas">
      <section className="w-full px-4 pb-5 pt-5 sm:px-8 sm:pb-7 sm:pt-9 lg:px-14 lg:pt-10 xl:px-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] sm:text-xs ${accentText}`}
            >
              {catalog.name} · {catalog.spanLabel} · {catalog.versions.length} Releases
            </div>

            <h2 className="mt-1.5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink-primary sm:mt-2 sm:text-5xl lg:text-[3.25rem]">
              {catalog.heroHeadline ??
                `Every ${catalog.name} release from ${catalog.inceptionYear} to today.`}
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:mt-3 sm:text-base lg:text-lg">
              {catalog.tagline}
            </p>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto sm:shrink-0 sm:gap-3">
            <ReleaseSelectDropdown
              versions={catalog.versions}
              selectedId={activeVersion?.id ?? ""}
              onSelect={(id) => {
                setSelectedId(id);
                setViewMode("story");
              }}
              ariaLabel="Jump to a release"
              accentBgClass={accentBg}
              align="right"
              className="min-w-0 flex-1 sm:flex-initial"
            />

            <button
              type="button"
              onClick={handleOpenCompare}
              className={`flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-transform duration-150 active:scale-[0.97] sm:gap-2 sm:px-4 sm:text-sm ${
                compareIds.length === 2
                  ? `${accentBg} text-canvas`
                  : "bg-ink-primary text-canvas hover:opacity-90"
              }`}
            >
              <CompareSplitIcon />
              <span>
                {compareIds.length > 0
                  ? `Compare (${compareIds.length})`
                  : "Compare"}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-hairline pt-4 sm:mt-7 sm:gap-4 sm:pt-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <div className="relative flex w-full items-center rounded-full bg-surface px-3.5 py-1.5 sm:px-4 sm:py-2 md:w-72 md:shrink-0">
              <SearchIcon className="shrink-0 text-ink-muted" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search releases by name, codename, flagship phone, or feature"
                placeholder="Search versions, devices..."
                className="w-full bg-transparent px-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-ink-muted hover:text-ink-primary"
                >
                  <CloseIcon />
                </button>
              ) : null}
            </div>

            <div
              role="group"
              aria-label="Filter by era"
              className="flex items-center gap-4 overflow-x-auto py-1 sm:gap-5"
            >
              <button
                type="button"
                onClick={() => setEraFilter("ALL")}
                aria-pressed={eraFilter === "ALL"}
                className={`min-h-[36px] shrink-0 border-b-2 px-0.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  eraFilter === "ALL"
                    ? "border-ink-primary text-ink-primary"
                    : "border-transparent text-ink-secondary hover:text-ink-primary"
                }`}
              >
                All Eras
              </button>

              {catalog.eras.map((era) => {
                const isSelected = eraFilter === era.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => setEraFilter(era.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[36px] shrink-0 border-b-2 px-0.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? "border-ink-primary text-ink-primary"
                        : "border-transparent text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {era.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Browse view mode"
              className="flex rounded-full bg-surface p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode("story")}
                aria-pressed={viewMode === "story"}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "story"
                    ? "bg-canvas text-ink-primary"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                <StoryViewIcon />
                <span>Story</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-pressed={viewMode === "gallery"}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "gallery"
                    ? "bg-canvas text-ink-primary"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                <GalleryGridIcon />
                <span>All Icons</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((current) => (current === "asc" ? "desc" : "asc"))
              }
              className="rounded-full bg-surface px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-well hover:text-ink-primary"
            >
              {sortOrder === "asc" ? "Oldest First" : "Newest First"}
            </button>
          </div>
        </div>

        {activeEraMeta ? (
          <p className="mt-4 text-sm text-ink-secondary">
            <span className="font-semibold text-ink-primary">
              {activeEraMeta.label} Era ({activeEraMeta.span}):
            </span>{" "}
            {activeEraMeta.description}
          </p>
        ) : null}

        {catalog.parallelTracks && catalog.parallelTracks.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-ink-muted">
              {catalog.trackFilterLabel ?? "Kernel Track"}:
            </span>
            <button
              type="button"
              onClick={() => setTrackFilter("ALL")}
              aria-pressed={trackFilter === "ALL"}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                trackFilter === "ALL"
                  ? "bg-ink-primary text-canvas"
                  : "bg-surface text-ink-secondary hover:bg-well hover:text-ink-primary"
              }`}
            >
              All Tracks
            </button>
            {catalog.parallelTracks.map((track) => {
              const isSelected = trackFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setTrackFilter(track.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    isSelected
                      ? `${accentBg} text-canvas`
                      : "bg-surface text-ink-secondary hover:bg-well hover:text-ink-primary"
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </section>

      {compareIds.length > 0 ? (
        <div className={`w-full px-4 py-3 sm:px-8 lg:px-14 xl:px-20 ${accentSoft}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-primary">
              <span className={accentText}>Compare queue:</span>
              {compareIds.map((id) => {
                const item = catalog.versions.find((v) => v.id === id);
                if (!item) return null;
                return (
                  <span
                    key={id}
                    className="rounded-full bg-canvas px-3 py-1 text-ink-primary"
                  >
                    {item.publicName} ({item.versionNumber})
                  </span>
                );
              })}
              {compareIds.length === 1 ? (
                <span className="text-ink-secondary">
                  Pick a second release or click Compare Now
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenCompare}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium text-canvas hover:opacity-90 ${accentBg}`}
              >
                Compare Now
              </button>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="rounded-full bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {viewMode === "story" ? (
        <>
          <section
            aria-label="Visual release timeline"
            className="w-full bg-surface px-4 py-4 sm:px-8 lg:px-14 xl:px-20"
          >
            <div className="flex w-full items-center gap-3">
              <button
                type="button"
                onClick={() => scrollRibbonBy("left")}
                aria-label="Scroll timeline left"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas text-ink-secondary hover:text-ink-primary sm:flex"
              >
                <ChevronLeftIcon />
              </button>

              {filteredVersions.length === 0 ? (
                <div className="flex-1 py-4 text-center text-sm text-ink-muted">
                  No releases match your search.
                </div>
              ) : (
                <div
                  ref={stripScrollRef}
                  className="flex flex-1 gap-2.5 overflow-x-auto pb-1 sm:gap-3"
                >
                  {filteredVersions.map((version) => {
                    const isActive = version.id === activeVersion?.id;
                    const shortLabel = getVersionShortName(version, catalog.name);
                    return (
                      <button
                        key={version.id}
                        type="button"
                        ref={(el) => {
                          if (el) {
                            cardRefs.current.set(version.id, el);
                          } else {
                            cardRefs.current.delete(version.id);
                          }
                        }}
                        onClick={() => setSelectedId(version.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`tm-card-interactive group flex w-[124px] shrink-0 flex-col items-start gap-2 rounded-2xl border p-2.5 text-left sm:w-[144px] sm:gap-2.5 sm:p-3.5 ${
                          isActive
                            ? "border-ink-primary bg-canvas"
                            : "border-transparent bg-canvas hover:border-strong"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <ReleaseEmblem
                            versionId={version.id}
                            versionNumber={version.versionNumber}
                            size="sm"
                            className={`transition-transform duration-150 group-hover:scale-105 ${
                              isActive ? accentSoft : ""
                            }`}
                          />
                          <span className="font-mono text-[11px] text-ink-muted">
                            {extractReleaseYear(version.releaseDate)}
                          </span>
                        </div>

                        <div className="w-full">
                          <div className="truncate font-display text-xs font-semibold text-ink-primary">
                            {shortLabel}
                          </div>
                          <div className="mt-0.5 flex items-center justify-between gap-1 font-mono text-[11px] text-ink-muted">
                            <span className="truncate">{getVersionBadgeLabel(version)}</span>
                            {version.supportStatus?.state ===
                            "extended-security" ? (
                              <span className={accentText}>LTS</span>
                            ) : version.supportStatus?.state === "active" &&
                              catalog.slug === "linux" ? (
                              <span className={accentText}>Live</span>
                            ) : version.releaseModel === "rolling" ||
                              version.releaseModel === "source" ? (
                              <span className="text-accent-spec">Roll</span>
                            ) : version.lineageTrack?.id === "nt-parallel" ? (
                              <span className={accentText}>NT</span>
                            ) : version.lineageTrack?.id === "win9x" ? (
                              <span className="text-accent-spec">9x</span>
                            ) : null}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => scrollRibbonBy("right")}
                aria-label="Scroll timeline right"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas text-ink-secondary transition-transform duration-150 hover:text-ink-primary active:scale-95 sm:flex"
              >
                <ChevronRightIcon />
              </button>
            </div>

            {filteredVersions.length > 0 ? (
              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-well">
                <div
                  className={`h-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${accentBg}`}
                  style={{
                    width: `${Math.round(
                      (activeSpecimenNumber / catalog.versions.length) * 100,
                    )}%`,
                  }}
                />
              </div>
            ) : null}
          </section>

          <main className="flex-1 bg-canvas">
            {activeVersion ? (
              <>
                <SpecimenDossier
                  catalog={catalog}
                  version={activeVersion}
                  specimenNumber={activeSpecimenNumber}
                  totalSpecimens={catalog.versions.length}
                  eraLabel={
                    eraLabelMap.get(activeVersion.era) ?? activeVersion.era
                  }
                  visibleChangelog={visibleChangelog}
                  actionsSlot={
                    <>
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(activeVersion.id)}
                        aria-pressed={isActiveQueued}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                          isActiveQueued
                            ? `${accentBg} text-canvas`
                            : "border border-strong bg-canvas text-ink-primary hover:border-ink-primary"
                        }`}
                      >
                        {isActiveQueued ? "Queued for Compare" : "Add to Compare"}
                      </button>

                      <Link
                        href={`/os/${catalog.slug}/${activeVersion.id}`}
                        className="flex items-center gap-1 rounded-full border border-strong bg-canvas px-4 py-2 text-xs font-medium text-ink-primary hover:border-ink-primary"
                      >
                        <span>Full Page</span>
                        <ArrowUpRightIcon />
                      </Link>

                      <div className="flex overflow-hidden rounded-full border border-strong bg-canvas divide-x divide-hairline">
                        <button
                          type="button"
                          disabled={!prev}
                          onClick={() => prev && setSelectedId(prev.id)}
                          aria-label="Previous release"
                          className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-primary hover:bg-well disabled:cursor-not-allowed disabled:text-ink-muted disabled:hover:bg-canvas"
                        >
                          <ChevronLeftIcon />
                          <span className="hidden sm:inline">Previous</span>
                        </button>
                        <button
                          type="button"
                          disabled={!next}
                          onClick={() => next && setSelectedId(next.id)}
                          aria-label="Next release"
                          className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-ink-primary hover:bg-well disabled:cursor-not-allowed disabled:text-ink-muted disabled:hover:bg-canvas"
                        >
                          <span className="hidden sm:inline">Next</span>
                          <ChevronRightIcon />
                        </button>
                      </div>
                    </>
                  }
                  changelogFilterSlot={
                    <div
                      role="group"
                      aria-label="Filter technical notes by category"
                      className="flex flex-wrap gap-1 rounded-full bg-canvas p-1"
                    >
                      {(["ALL", ...CHANGELOG_CATEGORIES] as const).map(
                        (category) => {
                          const isActiveCat = changelogFilter === category;
                          return (
                            <button
                              key={category}
                              type="button"
                              onClick={() => setChangelogFilter(category)}
                              aria-pressed={isActiveCat}
                              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                isActiveCat
                                  ? "bg-ink-primary text-canvas"
                                  : "text-ink-secondary hover:text-ink-primary"
                              }`}
                            >
                              {category === "ALL"
                                ? "All"
                                : CHANGELOG_CATEGORY_LABELS[category]}
                            </button>
                          );
                        },
                      )}
                    </div>
                  }
                />

                {catalog.namingShifts && catalog.namingShifts.length > 0 ? (
                  <ScrollDepthReveal>
                    <section
                      aria-label="Naming and platform shifts"
                      className="tm-lazy-section w-full px-4 pb-5 sm:px-8 lg:px-14 xl:px-20"
                    >
                      <div className="rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                            {catalog.shiftsHeading ?? `How ${catalog.name} names evolved`}
                          </h2>
                          <span className="text-xs text-ink-muted">
                            {catalog.architectureNote}
                          </span>
                        </div>

                        <div
                          className={
                            catalog.namingShifts.length === 4
                              ? "mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
                              : "mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
                          }
                        >
                          {catalog.namingShifts.map((shift) => (
                            <div
                              key={shift.label}
                              className="rounded-2xl bg-canvas p-5"
                            >
                              <div className={`font-mono text-xs font-medium ${accentText}`}>
                                {shift.span}
                              </div>
                              <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-primary">
                                {shift.label}
                              </h3>
                              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                                {shift.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </ScrollDepthReveal>
                ) : null}

                {firstRelease && latestRelease ? (
                  <ScrollDepthReveal>
                    <section
                      aria-label="Compare generations"
                      className="tm-lazy-section w-full px-4 pb-10 sm:px-8 lg:px-14 xl:px-20"
                    >
                      <div className="rounded-2xl bg-surface px-5 py-8 text-center sm:rounded-3xl sm:px-10 sm:py-12">
                        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl">
                          See how far {catalog.name} has come.
                        </h2>
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenPairCompare(
                              firstRelease.id,
                              activeVersion.id === firstRelease.id
                                ? latestRelease.id
                                : activeVersion.id,
                            )
                          }
                          className={`mt-3 inline-flex items-center gap-1 text-sm font-medium hover:underline ${accentText}`}
                        >
                          <span>
                            Compare {firstRelease.publicName} with{" "}
                            {activeVersion.id === firstRelease.id
                              ? latestRelease.publicName
                              : activeVersion.publicName}
                          </span>
                          <ChevronRightIcon />
                        </button>

                        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
                          {[
                            firstRelease,
                            activeVersion.id === firstRelease.id
                              ? latestRelease
                              : activeVersion,
                          ].map((item) => (
                            <Tilt3DFrame key={item.id} maxTilt={5}>
                              <div className="flex h-full flex-col items-center rounded-2xl border border-hairline bg-canvas p-6 sm:p-8">
                                <div className="tm-depth-front">
                                  <ReleaseEmblem
                                    versionId={item.id}
                                    versionNumber={item.versionNumber}
                                    size="lg"
                                  />
                                </div>
                                <h3 className="mt-4 font-display text-xl font-semibold text-ink-primary">
                                  {item.publicName}
                                </h3>
                                <p className="mt-1 font-mono text-xs text-ink-muted">
                                  {getVersionBadgeLabel(item)} ·{" "}
                                  {extractReleaseYear(item.releaseDate)} ·{" "}
                                  {getVersionSpecValue(item)}
                                </p>
                                <p className="mt-2 text-xs text-ink-secondary">
                                  {item.flagshipDevice}
                                </p>
                              </div>
                            </Tilt3DFrame>
                          ))}
                        </div>
                      </div>
                    </section>
                  </ScrollDepthReveal>
                ) : null}
              </>
            ) : (
              <div className="flex flex-col items-center gap-4 px-6 py-20 text-center">
                <h3 className="font-display text-2xl font-semibold text-ink-primary">
                  No releases match that search
                </h3>
                <p className="text-sm text-ink-secondary">
                  Try clearing your filters or searching by version number,
                  codename, or device name.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-full bg-ink-primary px-5 py-2 text-xs font-medium text-canvas"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </>
      ) : (
        <main className="w-full flex-1 px-4 pb-16 pt-4 sm:px-8 lg:px-14 xl:px-20">
          {filteredVersions.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <h3 className="font-display text-2xl font-semibold text-ink-primary">
                No releases match that search
              </h3>
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-full bg-ink-primary px-5 py-2 text-xs font-medium text-canvas"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {filteredVersions.map((version) => {
                const isQueued = compareIds.includes(version.id);
                const isSelected = version.id === activeVersion?.id;

                return (
                  <div
                    key={version.id}
                    className={`tm-card-interactive tm-lazy-section group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 ${
                      isSelected
                        ? "border-ink-primary bg-surface"
                        : "border-transparent bg-surface hover:border-strong"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <ReleaseEmblem
                          versionId={version.id}
                          versionNumber={version.versionNumber}
                          size="md"
                          className="bg-canvas"
                        />
                        <span className="font-mono text-xs text-ink-muted">
                          {extractReleaseYear(version.releaseDate)}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                        {version.publicName}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                        <span className={`font-mono ${accentText}`}>
                          {getVersionBadgeLabel(version)}
                        </span>
                        {version.internalCodename ? (
                          <>
                            <span>·</span>
                            <span>{version.internalCodename}</span>
                          </>
                        ) : null}
                      </div>

                      {version.supportStatus?.state === "extended-security" ? (
                        <div className={`mt-2 text-[11px] font-medium ${accentText}`}>
                          {version.supportStatus.label}
                        </div>
                      ) : null}

                      <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                        {version.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(version.id);
                          setViewMode("story");
                        }}
                        className="rounded-full bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-well"
                      >
                        Read Story
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleCompare(version.id)}
                        aria-pressed={isQueued}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          isQueued
                            ? `${accentBg} text-canvas`
                            : "bg-canvas text-ink-secondary hover:text-ink-primary"
                        }`}
                      >
                        {isQueued ? "Queued" : "Compare"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {isCompareOpen ? (
        <ComparisonDrawer
          catalog={catalog}
          allVersions={catalog.versions}
          firstId={resolvedComparePair[0]}
          secondId={resolvedComparePair[1]}
          onChangeFirstId={(id) => setCompareIds([id, resolvedComparePair[1]])}
          onChangeSecondId={(id) =>
            setCompareIds([resolvedComparePair[0], id])
          }
          onClearAndClose={() => {
            setCompareIds([]);
            setIsCompareOpen(false);
          }}
          onClose={() => setIsCompareOpen(false)}
        />
      ) : null}
    </div>
  );
}
