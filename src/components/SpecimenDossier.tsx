import type { ReactNode } from "react";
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
      key={version.id}
      aria-labelledby={`specimen-title-${version.id}`}
      className="tm-fade-settle flex w-full flex-col gap-6 px-4 py-8 sm:px-8 lg:px-14 lg:py-10 xl:px-20"
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="flex min-h-[144px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[164px] sm:p-6">
          <ReleaseEmblem
            versionId={version.id}
            versionNumber={version.versionNumber}
            size="md"
            className="bg-canvas"
          />
          <div className="mt-3 font-mono text-xs font-medium text-ink-secondary">
            {versionHeadingLabel}
          </div>
        </div>

        <div className="flex min-h-[144px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[164px] sm:p-6">
          <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-primary tabular-nums sm:text-5xl">
            {releaseYear}
          </div>
          <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
            {longReleaseDate}
          </div>
        </div>

        <div className="flex min-h-[144px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[164px] sm:p-6">
          <div className="font-display text-xl font-semibold tracking-[-0.025em] text-ink-primary tabular-nums sm:text-2xl lg:text-[1.65rem]">
            {specValue}
          </div>
          <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
            {eraLabel} Era · {specimenNumber} of {totalSpecimens}
          </div>
        </div>

        <div className="flex min-h-[144px] flex-col items-center justify-center rounded-2xl bg-surface p-4 text-center sm:min-h-[164px] sm:p-6">
          <div className="font-display text-base font-semibold leading-snug tracking-[-0.02em] text-ink-primary sm:text-xl lg:text-2xl">
            {version.flagshipDevice}
          </div>
          <div className="mt-2 text-xs font-medium text-ink-secondary sm:text-sm">
            {version.packageFormat
              ? `${version.packageFormat}${version.endOfSupport ? ` · ${version.endOfSupport}` : ""}`
              : version.endOfSupport
                ? `Support: ${version.endOfSupport}`
                : "Launch Flagship"}
          </div>
        </div>
      </div>

      <section
        aria-label="Release showcase"
        className="rounded-3xl bg-surface p-6 sm:p-10 lg:p-14"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] ${accent.text}`}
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
                  <span>Codename {version.internalCodename}</span>
                </>
              ) : null}
            </div>

            <h1
              id={`specimen-title-${version.id}`}
              className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink-primary sm:text-5xl lg:text-6xl"
            >
              {version.publicName}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {version.summary}
            </p>

            {version.versionJumpNote || version.supportStatus || version.endOfSupport ? (
              <div className="mt-5 flex flex-col gap-2.5">
                {version.versionJumpNote ? (
                  <div
                    className={`rounded-2xl px-4 py-3 text-xs leading-relaxed text-ink-primary ${accent.soft}`}
                  >
                    <span className={`font-semibold ${accent.text}`}>
                      Numbering Shift:{" "}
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
                      Support Lifecycle:{" "}
                    </span>
                    Released {longReleaseDate}; support status: {version.endOfSupport}.
                  </div>
                ) : null}
              </div>
            ) : null}

            {actionsSlot ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {actionsSlot}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="group flex w-full max-w-sm flex-col items-center justify-center rounded-3xl border border-hairline bg-canvas p-10 sm:p-14">
              <div className="tm-emblem-pop transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                <ReleaseEmblem
                  versionId={version.id}
                  versionNumber={version.versionNumber}
                  size="xl"
                />
              </div>

              <div className="mt-6 text-center">
                <div className="font-display text-lg font-semibold text-ink-primary">
                  {version.publicName}
                </div>
                <div className="mt-0.5 font-mono text-xs text-ink-muted">
                  {versionBadgeLabel} · {specValue}
                </div>
              </div>

              {catalog.eras.length > 0 ? (
                <div
                  aria-label="Era timeline position"
                  className="mt-5 flex items-center gap-2.5"
                >
                  {catalog.eras.map((era) => {
                    const isCurrentEra = era.id === version.era;
                    return (
                      <span
                        key={era.id}
                        title={`${era.label} Era`}
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isCurrentEra
                            ? "bg-ink-primary ring-2 ring-strong ring-offset-2 ring-offset-canvas"
                            : "bg-well"
                        }`}
                      />
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {version.subVersions && version.subVersions.length > 0 ? (
        <section
          aria-label="Feature updates and sub-versions"
          className="rounded-3xl bg-surface p-7 sm:p-10 lg:p-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
              Feature Update Waves
            </h2>
            <span className="text-xs text-ink-muted">
              {catalog.slug === "windows"
                ? "Windows as a Service servicing progression"
                : "Release branches, derivatives, and sub-versions"}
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
      ) : null}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section
          aria-label="Cultural context"
          className="flex flex-col justify-between rounded-3xl bg-surface p-7 sm:p-10 lg:p-12"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-event">
              Cultural Moment · {version.culturalEvent.year}
            </div>

            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
              {version.culturalEvent.headline}
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
              {version.culturalEvent.story}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between rounded-2xl bg-canvas px-6 py-5">
            <div>
              <div className="text-xs font-medium text-ink-muted">
                Historical Context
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
          className="rounded-3xl bg-surface p-7 sm:p-10 lg:p-12"
        >
          <div
            className={`text-xs font-semibold uppercase tracking-[0.06em] ${accent.text}`}
          >
            Key Highlights
          </div>

          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink-primary sm:text-3xl">
            What changed in {version.publicName}
          </h2>

          <ol className="mt-6 divide-y divide-hairline">
            {version.headlineFeatures.map((feature, idx) => (
              <li
                key={feature.title}
                className="grid grid-cols-[2rem_1fr] gap-3 py-4 first:pt-0 last:pb-0"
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

      <section
        aria-label="Technical notes"
        className="rounded-3xl bg-surface p-7 sm:p-10 lg:p-12"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
              Under the Hood
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              System, security, hardware, and developer updates shipped in {version.publicName}
            </p>
          </div>

          {changelogFilterSlot ? <div>{changelogFilterSlot}</div> : null}
        </div>

        {changelogEntries.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {changelogEntries.map((item, idx) => (
              <div
                key={`${item.category}-${idx}`}
                className="rounded-2xl bg-canvas p-5"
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
    </article>
  );
}
