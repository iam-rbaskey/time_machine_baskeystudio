"use client";

import { useState } from "react";
import { Tilt3DFrame } from "@/src/components/MotionPrimitives";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";

interface EmblemStageCardProps {
  versionId: string;
  versionNumber: string;
  publicName: string;
  badgeLabel: string;
  specValue: string;
  releaseDateDisplay: string;
  flagshipDevice: string;
  internalCodename: string | null;
  eraLabel: string;
  eraIds: readonly { id: string; label: string }[];
  activeEra: string;
  accentTextClass: string;
}

export function EmblemStageCard({
  versionId,
  versionNumber,
  publicName,
  badgeLabel,
  specValue,
  releaseDateDisplay,
  flagshipDevice,
  internalCodename,
  eraLabel,
  eraIds,
  activeEra,
  accentTextClass,
}: EmblemStageCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <Tilt3DFrame maxTilt={6} className="w-full max-w-xs sm:max-w-sm">
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? `Flip back to emblem for ${publicName}`
            : `Flip card to view quick facts for ${publicName}`
        }
        className="tm-perspective group block w-full text-left focus:outline-none"
      >
        <div
          className={`tm-preserve-3d relative grid w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "tm-rotate-y-180" : ""
          }`}
        >
          <div
            className={`tm-backface-hidden col-start-1 row-start-1 flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-hairline bg-canvas p-6 text-center transition-colors group-hover:border-strong sm:min-h-[300px] sm:rounded-3xl sm:p-8 ${
              flipped ? "pointer-events-none" : ""
            }`}
          >
            <div key={versionId} className="tm-emblem-pop tm-depth-front">
              <ReleaseEmblem
                versionId={versionId}
                versionNumber={versionNumber}
                size="lg"
                className="sm:h-36 sm:w-36 sm:rounded-3xl"
              />
            </div>

            <div key={`caption-${versionId}`} className="tm-stat-swap mt-4 sm:mt-5">
              <div className="font-display text-base font-semibold text-ink-primary sm:text-lg">
                {publicName}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-ink-muted sm:text-xs">
                {badgeLabel} · {flagshipDevice}
              </div>
            </div>

            {eraIds.length > 0 ? (
              <div
                aria-label="Timeline position"
                className="mt-3.5 flex items-center gap-2 sm:mt-4"
              >
                {eraIds.map((era) => {
                  const isCurrentEra = era.id === activeEra;
                  return (
                    <span
                      key={era.id}
                      title={`${era.label} Chapter`}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isCurrentEra
                          ? "bg-ink-primary ring-2 ring-strong ring-offset-2 ring-offset-canvas"
                          : "bg-well"
                      }`}
                    />
                  );
                })}
              </div>
            ) : null}

            <div className="mt-3 font-mono text-[10px] text-ink-muted">
              Tap card to flip in 3D
            </div>
          </div>

          <div
            className={`tm-backface-hidden tm-rotate-y-180 col-start-1 row-start-1 flex min-h-[250px] flex-col justify-between rounded-2xl border border-strong bg-canvas p-5 text-left sm:min-h-[300px] sm:rounded-3xl sm:p-7 ${
              flipped ? "" : "pointer-events-none"
            }`}
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <span
                className={`text-xs font-semibold uppercase tracking-[0.06em] ${accentTextClass}`}
              >
                At a Glance
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                {badgeLabel}
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-ink-muted">Name</span>
                <span className="font-medium text-ink-primary">{publicName}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-ink-muted">Released</span>
                <span className="font-mono text-ink-primary">
                  {releaseDateDisplay}
                </span>
              </div>
              {internalCodename ? (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-ink-muted">Nickname</span>
                  <span className="truncate text-ink-primary">
                    {internalCodename}
                  </span>
                </div>
              ) : null}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-ink-muted">Famous Device</span>
                <span className="truncate text-ink-primary">
                  {flagshipDevice}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-ink-muted">Era</span>
                <span className="text-ink-primary">{eraLabel}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-ink-muted">Built On</span>
                <span className="truncate font-mono text-ink-primary">
                  {specValue}
                </span>
              </div>
            </div>

            <div className="border-t border-hairline pt-2.5 text-center font-mono text-[10px] text-ink-muted">
              Tap to flip back
            </div>
          </div>
        </div>
      </button>
    </Tilt3DFrame>
  );
}
