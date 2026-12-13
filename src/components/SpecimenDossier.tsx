import type { ReactNode } from "react";
import { EmblemStageCard } from "@/src/components/EmblemStageCard";
import { ScrollDepthReveal } from "@/src/components/MotionPrimitives";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import {
  CHANGELOG_CATEGORY_LABELS,
  extractReleaseYear,
  formatArchiveIndex,
  getOSAccentClasses,
  getVersionBadgeLabel,
  getVersionHeadingLabel,
  getVersionSpecValue,
  getVersionTimelineDateLabel,
} from "@/src/lib/archive";
import type {
  OSCatalog,
  OSChangelogEntry,
  OSVersion,
} from "@/src/types/os";

interface SpecimenDossierProps {
  catalog: OSCatalog<string>;
  version: OSVersion<string>;
  specimenNumber: number;
  totalSpecimens: number;
  eraLabel: string;
  visibleChangelog?: readonly OSChangelogEntry[];
  actionsSlot?: ReactNode;
  changelogFilterSlot?: ReactNode;
}

export function SpecimenDossier({
  catalog,
  version,
  specimenNumber,
  totalSpecimens,
  eraLabel,
  visibleChangelog,
  actionsSlot,
  changelogFilterSlot,
}: SpecimenDossierProps) {
  const changelogEntries = visibleChangelog ?? version.changelog;
  const releaseYear = extractReleaseYear(version.releaseDate);
  const longReleaseDate = getVersionTimelineDateLabel(version);
  const specValue = getVersionSpecValue(version);
  const versionHeadingLabel = getVersionHeadingLabel(version);
  const versionBadgeLabel = getVersionBadgeLabel(version);
  const accent = getOSAccentClasses(catalog.slug);

  return (
    <article
      aria-labelledby={`specimen-title-${version.id}`}
      className="flex w-full flex-col gap-4 px-4 py-5 sm:gap-5 sm:px-8 sm:py-8 lg:px-14 lg:py-9 xl:px-20"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        <div className="flex min-h-[92px] flex-col items-center justify-center rounded-2xl bg-surface p-3 text-center sm:min-h-[136px] sm:p-5">
          <ReleaseEmblem
            versionId={version.id}
            versionNumber={version.versionNumber}
            size="sm"
            className="bg-canvas sm:h-12 sm:w-12"
          />
          <div className="mt-2 font-mono text-[11px] font-medium text-ink-secondary sm:mt-2.5 sm:text-xs">
            {versionHeadingLabel}
          </div>
        </div>

        <div className="flex min-h-[92px] flex-col items-center justify-center rounded-2xl bg-surface p-3 text-center sm:min-h-[136px] sm:p-5">
          <div className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-4xl">
            {releaseYear}
          </div>
          <div className="mt-1 line-clamp-1 text-[11px] font-medium text-ink-secondary sm:mt-1.5 sm:text-xs">
            {longReleaseDate}
          </div>
        </div>

        <div className="flex min-h-[92px] flex-col items-center justify-center rounded-2xl bg-surface p-3 text-center sm:min-h-[136px] sm:p-5">
          <div className="line-clamp-2 font-display text-sm font-semibold tracking-[-0.02em] text-ink-primary tabular-nums sm:text-xl lg:text-2xl">
            {specValue}
          </div>
          <div className="mt-1 text-[11px] font-medium text-ink-secondary sm:mt-1.5 sm:text-xs">
            {eraLabel} · {specimenNumber} of {totalSpecimens}
          </div>
        </div>

        <div className="flex min-h-[92px] flex-col items-center justify-center rounded-2xl bg-surface p-3 text-center sm:min-h-[136px] sm:p-5">
          <div className="line-clamp-2 font-display text-sm font-semibold leading-snug tracking-[-0.02em] text-ink-primary sm:text-lg lg:text-xl">
            {version.flagshipDevice}
          </div>
          <div className="mt-1 line-clamp-1 text-[11px] font-medium text-ink-secondary sm:mt-1.5 sm:text-xs">
            {version.packageFormat
              ? `${version.packageFormat}${version.endOfSupport ? ` · ${version.endOfSupport}` : ""}`
              : version.endOfSupport
                ? `Updates: ${version.endOfSupport}`
                : "Famous Device"}
          </div>
        </div>
      </div>

      <section
        aria-label="Release showcase"
        className="rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              className={`flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] sm:text-xs ${accent.text}`}
            >
              <span>{catalog.name}</span>
              <span aria-hidden="true">·</span>
              <span>{eraLabel} Era</span>
              {version.lineageTrack ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{version.lineageTrack.label}</span>
                </>
              ) : null}
              {version.internalCodename ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Nickname: {version.internalCodename}</span>
                </>
              ) : null}
            </div>

            <h1
              id={`specimen-title-${version.id}`}
              className="mt-2 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink-primary sm:mt-3 sm:text-5xl lg:text-[3.25rem]"
            >
              {version.publicName}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-ink-secondary sm:mt-4 sm:text-base sm:leading-[1.7]">
              {version.summary}
            </p>

            {version.versionJumpNote || version.supportStatus || version.endOfSupport ? (
              <div className="mt-5 flex flex-col gap-2.5">
                {version.versionJumpNote ? (
                  <div
                    className={`rounded-2xl px-4 py-3 text-xs leading-relaxed text-ink-primary ${accent.soft}`}
                  >
                    <span className={`font-semibold ${accent.text}`}>
                      Why the Number Jumped:{" "}
                    </span>
                    {version.versionJumpNote}
                  </div>
                ) : null}

                {version.supportStatus ? (
                  <div className="rounded-2xl bg-canvas px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                    <span className="font-semibold text-ink-primary">
                      {version.supportStatus.label}:{" "}
                    </span>
                    {version.supportStatus.detail}
                  </div>
                ) : version.endOfSupport ? (
                  <div className="rounded-2xl bg-canvas px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                    <span className="font-semibold text-ink-primary">
                      Updates & Lifecycle:{" "}
                    </span>
                    Released {longReleaseDate}; update status: {version.endOfSupport}.
                  </div>
                ) : null}
              </div>
            ) : null}

            {actionsSlot ? (
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                {actionsSlot}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <EmblemStageCard
              key={version.id}
              versionId={version.id}
              versionNumber={version.versionNumber}
              publicName={version.publicName}
              badgeLabel={versionBadgeLabel}
              specValue={specValue}
              releaseDateDisplay={longReleaseDate}
              flagshipDevice={version.flagshipDevice}
              internalCodename={version.internalCodename}
              eraLabel={eraLabel}
              eraIds={catalog.eras}
              activeEra={version.era}
              accentTextClass={accent.text}
            />
          </div>
        </div>
      </section>

      {version.subVersions && version.subVersions.length > 0 ? (
        <ScrollDepthReveal>
          <section
            aria-label="Feature updates and sub-versions"
            className="tm-lazy-section rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
                Major Update Waves
              </h2>
              <span className="text-xs text-ink-muted">
                {catalog.slug === "windows"
                  ? "How this version evolved over annual updates"
                  : "Notable editions and sub-branches"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {version.subVersions.map((sv) => (
                <div key={sv.version} className="rounded-2xl bg-canvas p-5">
                  <div className={`font-mono text-xs font-medium ${accent.text}`}>
                    {sv.span}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-primary">
                    {sv.version}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {sv.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollDepthReveal>
      ) : null}

      <ScrollDepthReveal>
        <div className="tm-lazy-section grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
          <section
            aria-label="Cultural context"
            className="flex flex-col justify-between rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-event sm:text-xs">
                What Happened That Year · {version.culturalEvent.year}
              </div>

              <h2 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:mt-2.5 sm:text-2xl lg:text-3xl">
                {version.culturalEvent.headline}
              </h2>

              <p className="mt-3 text-sm leading-[1.65] text-ink-secondary sm:mt-4 sm:text-base sm:leading-[1.7]">
                {version.culturalEvent.story}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-canvas px-4 py-3.5 sm:mt-7 sm:px-6 sm:py-4">
              <div>
                <div className="text-xs font-medium text-ink-muted">
                  Launched Alongside
                </div>
                <div className="mt-0.5 text-sm font-medium text-ink-primary">
                  {version.flagshipDevice}
                </div>
              </div>
              <div className="font-display text-3xl font-semibold tracking-[-0.03em] text-accent-event tabular-nums">
                {version.culturalEvent.year}
              </div>
            </div>
          </section>

          <section
            aria-label="Key highlights"
            className="rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10"
          >
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.06em] sm:text-xs ${accent.text}`}
            >
              Why People Remember It
            </div>

            <h2 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:mt-2.5 sm:text-2xl lg:text-3xl">
              Big Changes in {version.publicName}
            </h2>

            <ol className="mt-4 divide-y divide-hairline sm:mt-6">
              {version.headlineFeatures.map((feature, idx) => (
                <li
                  key={feature.title}
                  className="grid grid-cols-[1.75rem_1fr] gap-2.5 py-3 first:pt-0 last:pb-0 sm:grid-cols-[2rem_1fr] sm:gap-3 sm:py-3.5"
                >
                  <span className={`pt-0.5 font-mono text-xs font-medium ${accent.text}`}>
                    {formatArchiveIndex(idx)}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold leading-snug text-ink-primary">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-[1.6] text-ink-secondary">
                      {feature.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </ScrollDepthReveal>

      <ScrollDepthReveal>
        <section
          aria-label="Technical notes"
          className="tm-lazy-section rounded-2xl bg-surface p-5 sm:rounded-3xl sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-2xl lg:text-3xl">
                Behind the Scenes
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary sm:mt-1 sm:text-sm">
                How design, speed, safety, and device support improved in {version.publicName}
              </p>
            </div>

            {changelogFilterSlot ? <div>{changelogFilterSlot}</div> : null}
          </div>

          {changelogEntries.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 md:grid-cols-2">
              {changelogEntries.map((item, idx) => (
                <div
                  key={`${item.category}-${idx}`}
                  className="rounded-2xl bg-canvas p-4 sm:p-5"
                >
                  <span className="inline-block rounded-md bg-accent-spec-soft px-2.5 py-0.5 text-xs font-medium text-accent-spec">
                    {CHANGELOG_CATEGORY_LABELS[item.category]}
                  </span>
                  <p className="mt-3 text-sm leading-[1.65] text-ink-primary">
                    {item.entry}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-canvas p-6 text-sm text-ink-muted">
              No changes recorded under this category for {version.publicName}.
            </div>
          )}
        </section>
      </ScrollDepthReveal>
    </article>
  );
}
