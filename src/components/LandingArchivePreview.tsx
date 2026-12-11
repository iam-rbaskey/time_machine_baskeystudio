"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, ChevronRightIcon } from "@/src/components/Icons";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import {
  extractReleaseYear,
  getOSAccentClasses,
  getVersionBadgeLabel,
  getVersionSpecValue,
  getVersionTimelineDateLabel,
} from "@/src/lib/archive";
import type { OSSlug, OSVersion } from "@/src/types/os";

export interface FeaturedOSCollection {
  slug: OSSlug;
  name: string;
  versions: readonly OSVersion<string>[];
}

interface LandingArchivePreviewProps {
  collections: readonly FeaturedOSCollection[];
}

export function LandingArchivePreview({
  collections,
}: LandingArchivePreviewProps) {
  const [activeSlug, setActiveSlug] = useState<OSSlug>(
    collections[0]?.slug ?? "android",
  );

  const activeCollection =
    collections.find((item) => item.slug === activeSlug) ?? collections[0];

  const [selectedIdsBySlug, setSelectedIdsBySlug] = useState<
    Partial<Record<OSSlug, string>>
  >(() => {
    const initial: Partial<Record<OSSlug, string>> = {};
    for (const col of collections) {
      initial[col.slug] = col.versions[2]?.id ?? col.versions[0]?.id;
    }
    return initial;
  });

  if (!activeCollection || activeCollection.versions.length === 0) {
    return null;
  }

  const activeId =
    selectedIdsBySlug[activeCollection.slug] ??
    activeCollection.versions[0].id;

  const active =
    activeCollection.versions.find((item) => item.id === activeId) ??
    activeCollection.versions[0];

  const accent = getOSAccentClasses(activeCollection.slug);
  const accentText = accent.text;
  const accentSoft = accent.soft;

  return (
    <section
      aria-label="Interactive milestone preview"
      className="rounded-3xl bg-surface p-6 sm:p-10 lg:p-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className={`text-xs font-semibold uppercase tracking-[0.08em] ${accentText}`}
            >
              Interactive Preview · {activeCollection.name}
            </div>

            {collections.length > 1 ? (
              <div
                role="group"
                aria-label="Select archive wing"
                className="flex flex-wrap gap-0.5 rounded-full bg-canvas p-1"
              >
                {collections.map((col) => {
                  const isCurrent = col.slug === activeCollection.slug;
                  return (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() => setActiveSlug(col.slug)}
                      aria-pressed={isCurrent}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                        isCurrent
                          ? "bg-ink-primary text-canvas"
                          : "text-ink-secondary hover:text-ink-primary"
                      }`}
                    >
                      {col.name}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary sm:text-4xl lg:text-5xl">
            Pick an era. Step inside the release.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-[1.7] text-ink-secondary sm:text-base">
            Every entry in Time Machine pairs the release emblem, flagship hardware, technical shifts under the hood, and the real-world story behind it.
          </p>

          <div
            role="tablist"
            aria-label={`Featured ${activeCollection.name} milestones`}
            className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-6"
          >
            {activeCollection.versions.map((version) => {
              const isSelected = version.id === active.id;
              return (
                <button
                  key={version.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() =>
                    setSelectedIdsBySlug((prev) => ({
                      ...prev,
                      [activeCollection.slug]: version.id,
                    }))
                  }
                  className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                    isSelected
                      ? "border-ink-primary bg-canvas"
                      : "border-transparent bg-canvas hover:-translate-y-0.5 hover:border-strong"
                  }`}
                >
                  <ReleaseEmblem
                    versionId={version.id}
                    versionNumber={version.versionNumber}
                    size="sm"
                    className={`transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                      isSelected ? accentSoft : ""
                    }`}
                  />
                  <span className="max-w-full truncate font-mono text-[11px] font-medium text-ink-primary">
                    {getVersionBadgeLabel(version)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            key={active.id}
            className="tm-fade-settle rounded-3xl border border-hairline bg-canvas p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="tm-emblem-pop">
                  <ReleaseEmblem
                    versionId={active.id}
                    versionNumber={active.versionNumber}
                    size="lg"
                  />
                </div>
                <div>
                  <div className="font-mono text-xs text-ink-muted">
                    {getVersionTimelineDateLabel(active)} ·{" "}
                    {getVersionSpecValue(active)}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                    {active.publicName}
                  </h3>
                  <div className={`mt-0.5 text-xs font-medium ${accentText}`}>
                    {active.flagshipDevice}
                  </div>
                </div>
              </div>

              <div className="hidden font-display text-4xl font-semibold tracking-[-0.04em] text-well tabular-nums sm:block">
                {extractReleaseYear(active.releaseDate)}
              </div>
            </div>

            <p className="mt-5 text-sm leading-[1.7] text-ink-secondary sm:text-base">
              {active.summary}
            </p>

            <div className="mt-5 rounded-2xl bg-accent-event-soft p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-event">
                Cultural Moment · {active.culturalEvent.year}
              </div>
              <div className="mt-1 font-display text-base font-semibold text-ink-primary">
                {active.culturalEvent.headline}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
              <Link
                href={`/os/${activeCollection.slug}?v=${active.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-primary px-4 py-2 text-xs font-medium text-canvas transition-transform duration-150 active:scale-[0.98]"
              >
                <span>Open in {activeCollection.name} Timeline</span>
                <ChevronRightIcon />
              </Link>

              <Link
                href={`/os/${activeCollection.slug}/${active.id}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <span>Standalone Page</span>
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
