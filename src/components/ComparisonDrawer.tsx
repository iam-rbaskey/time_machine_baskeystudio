"use client";

import { CloseIcon, CompareSplitIcon } from "@/src/components/Icons";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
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
  const accentText = getOSAccentClasses(catalog.slug).text;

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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-2xl bg-surface px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="compare-slot-a"
                className="text-xs font-medium text-ink-muted"
              >
                First Release
              </label>
              <select
                id="compare-slot-a"
                value={first.id}
                onChange={(event) => onChangeFirstId(event.target.value)}
                className="w-full rounded-full border border-strong bg-canvas px-4 py-1.5 text-xs font-medium text-ink-primary sm:w-auto sm:min-w-[220px]"
              >
                {allVersions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.versionBadgeLabel ?? item.versionNumber} · {item.publicName}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl bg-surface px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="compare-slot-b"
                className="text-xs font-medium text-ink-muted"
              >
                Second Release
              </label>
              <select
                id="compare-slot-b"
                value={second.id}
                onChange={(event) => onChangeSecondId(event.target.value)}
                className="w-full rounded-full border border-strong bg-canvas px-4 py-1.5 text-xs font-medium text-ink-primary sm:w-auto sm:min-w-[220px]"
              >
                {allVersions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.versionBadgeLabel ?? item.versionNumber} · {item.publicName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-surface p-5">
              <div className="text-xs text-ink-muted">Time Between Releases</div>
              <div className="mt-1.5 font-display text-lg font-semibold text-ink-primary">
                {delta.elapsedLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-5">
              <div className="text-xs text-ink-muted">{catalog.specFieldLabel}</div>
              <div className="mt-1.5 font-display text-lg font-semibold text-accent-spec">
                {delta.specDeltaLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-5">
              <div className="text-xs text-ink-muted">Era Progression</div>
              <div className={`mt-1.5 font-display text-lg font-semibold ${accentText}`}>
                {delta.eraTransitionLabel}
              </div>
            </div>
            <div className="rounded-2xl bg-surface p-5">
              <div className="text-xs text-ink-muted">Flagship Hardware</div>
              <div className="mt-1.5 truncate font-display text-base font-semibold text-ink-secondary">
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
                      {columnIdx === 0 ? "Earlier Release" : "Later Release"} ·{" "}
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
                    Key Highlights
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
                    Under the Hood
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
                    Cultural Moment · {item.culturalEvent.year}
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
