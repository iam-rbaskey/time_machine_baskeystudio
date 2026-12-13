"use client";

import { CloseIcon, CompareSplitIcon } from "@/src/components/Icons";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import { ReleaseSelectDropdown } from "@/src/components/ReleaseSelectDropdown";
import {
  CHANGELOG_CATEGORY_LABELS,
  computeVersionDelta,
  getOSAccentClasses,
  getVersionHeadingLabel,
  getVersionSpecValue,
  getVersionTimelineDateLabel,
} from "@/src/lib/archive";
import type { OSCatalog, OSVersion } from "@/src/types/os";

interface ComparisonDrawerProps {
  catalog: OSCatalog<string>;
  allVersions: readonly OSVersion<string>[];
  firstId: string;
  secondId: string;
  onChangeFirstId: (id: string) => void;
  onChangeSecondId: (id: string) => void;
  onClearAndClose: () => void;
  onClose: () => void;
}

export function ComparisonDrawer({
  catalog,
  allVersions,
  firstId,
  secondId,
  onChangeFirstId,
  onChangeSecondId,
  onClearAndClose,
  onClose,
}: ComparisonDrawerProps) {
  const first =
    allVersions.find((item) => item.id === firstId) ?? allVersions[0];
  const second =
    allVersions.find((item) => item.id === secondId) ??
    allVersions[allVersions.length - 1];

  const delta = computeVersionDelta(first, second, catalog);
  const columns = [delta.earlier, delta.later] as const;
  const accent = getOSAccentClasses(catalog.slug);
  const accentText = accent.text;
  const accentBg = accent.bg;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare operating system releases"
      className="tm-drawer-rise fixed inset-0 z-50 flex flex-col bg-canvas"
    >
      <div className="border-b border-hairline bg-canvas px-4 py-4 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CompareSplitIcon className={accentText} />
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-primary">
              Compare {catalog.name} Releases
            </h2>
            <span className="hidden text-sm text-ink-muted sm:inline">
              · {delta.earlier.publicName} and {delta.later.publicName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClearAndClose}
              className="text-xs font-medium text-ink-secondary hover:text-ink-primary"
            >
              Clear Selection
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 rounded-full bg-ink-primary px-4 py-1.5 text-xs font-medium text-canvas hover:opacity-90"
            >
              <span>Done</span>
              <CloseIcon />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-canvas">
        <div className="flex w-full flex-col gap-6 px-4 py-8 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <div className="flex flex-col gap-2 rounded-2xl bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5">
              <span className="text-xs font-medium text-ink-muted">
                First Choice
              </span>
              <ReleaseSelectDropdown
                versions={allVersions}
                selectedId={first.id}
                onSelect={onChangeFirstId}
                ariaLabel="Choose first release to compare"
                accentBgClass={accentBg}
                align="right"
                className="w-full sm:w-auto"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-2xl bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5">
              <span className="text-xs font-medium text-ink-muted">
                Second Choice
              </span>
              <ReleaseSelectDropdown
                versions={allVersions}
                selectedId={second.id}
                onSelect={onChangeSecondId}
                ariaLabel="Choose second release to compare"
                accentBgClass={accentBg}
                align="right"
                className="w-full sm:w-auto"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <div className="rounded-2xl bg-surface p-4 sm:p-5">
              <div className="text-[11px] text-ink-muted sm:text-xs">Time Between Them</div>
              <div className="mt-1 font-display text-sm font-semibold text-ink-primary sm:mt-1.5 sm:text-lg">
                {delta.elapsedLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-4 sm:p-5">
              <div className="text-[11px] text-ink-muted sm:text-xs">Platform Jump</div>
              <div className="mt-1 font-display text-sm font-semibold text-accent-spec sm:mt-1.5 sm:text-lg">
                {delta.specDeltaLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-4 sm:p-5">
              <div className="text-[11px] text-ink-muted sm:text-xs">How the Era Changed</div>
              <div className={`mt-1 font-display text-sm font-semibold sm:mt-1.5 sm:text-lg ${accentText}`}>
                {delta.eraTransitionLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-4 sm:p-5">
              <div className="text-[11px] text-ink-muted sm:text-xs">Devices Then & Now</div>
              <div className="mt-1 truncate font-display text-sm font-semibold text-ink-secondary sm:mt-1.5 sm:text-base">
                {delta.earlier.flagshipDevice} to {delta.later.flagshipDevice}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {columns.map((item, columnIdx) => (
              <section
                key={`${item.id}-${columnIdx}`}
                aria-label={item.publicName}
                className="flex flex-col gap-6 rounded-3xl bg-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-4 border-b border-hairline pb-5">
                  <ReleaseEmblem
                    versionId={item.id}
                    versionNumber={item.versionNumber}
                    size="md"
                    className="bg-canvas"
                  />
                  <div>
                    <div className="text-xs font-medium text-ink-muted">
                      {columnIdx === 0 ? "Earlier" : "Newer"} ·{" "}
                      {getVersionTimelineDateLabel(item)}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-ink-primary">
                      {item.publicName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                      <span className={`font-mono ${accentText}`}>
                        {getVersionHeadingLabel(item)}
                      </span>
                      <span>·</span>
                      <span>{getVersionSpecValue(item)}</span>
                      <span>·</span>
                      <span>{item.flagshipDevice}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-[1.65] text-ink-secondary">
                  {item.summary}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    Big Changes
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {item.headlineFeatures.map((feature) => (
                      <li
                        key={feature.title}
                        className="rounded-2xl bg-canvas p-4"
                      >
                        <div className="text-sm font-semibold text-ink-primary">
                          {feature.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {feature.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    Behind the Scenes
                  </h4>
                  <ul className="mt-3 divide-y divide-hairline rounded-2xl bg-canvas">
                    {item.changelog.map((entry, entryIdx) => (
                      <li
                        key={`${entry.category}-${entryIdx}`}
                        className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3"
                      >
                        <span className="w-24 shrink-0 text-xs font-medium text-accent-spec">
                          {CHANGELOG_CATEGORY_LABELS[entry.category]}
                        </span>
                        <span className="text-xs leading-relaxed text-ink-primary">
                          {entry.entry}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-accent-event-soft p-5">
                  <div className="text-xs font-semibold text-accent-event">
                    What Happened That Year · {item.culturalEvent.year}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-ink-primary">
                    {item.culturalEvent.headline}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {item.culturalEvent.story}
                  </p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
