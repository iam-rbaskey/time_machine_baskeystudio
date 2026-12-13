"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDownIcon, SearchIcon } from "@/src/components/Icons";
import { ReleaseEmblem } from "@/src/components/ReleaseEmblem";
import { extractReleaseYear, getVersionBadgeLabel } from "@/src/lib/archive";
import type { OSVersion } from "@/src/types/os";

interface ReleaseSelectDropdownProps {
  versions: readonly OSVersion<string>[];
  selectedId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
  accentBgClass?: string;
  align?: "left" | "right";
  className?: string;
}

export function ReleaseSelectDropdown({
  versions,
  selectedId,
  onSelect,
  ariaLabel,
  accentBgClass = "bg-ink-primary",
  align = "right",
  className = "",
}: ReleaseSelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selected =
    versions.find((item) => item.id === selectedId) ?? versions[0];

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return versions;
    return versions.filter(
      (item) =>
        item.publicName.toLowerCase().includes(q) ||
        item.versionNumber.toLowerCase().includes(q) ||
        (item.internalCodename ?? "").toLowerCase().includes(q) ||
        extractReleaseYear(item.releaseDate).includes(q),
    );
  }, [versions, filterText]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (!selected) return null;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setFilterText("");
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        className="flex min-h-[40px] w-full items-center justify-between gap-2.5 rounded-full border border-strong bg-canvas py-1.5 pl-2 pr-3.5 text-left transition-colors hover:border-ink-primary sm:w-auto sm:min-w-[230px]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <ReleaseEmblem
            versionId={selected.id}
            versionNumber={selected.versionNumber}
            size="xs"
          />
          <span className="truncate text-xs font-medium text-ink-primary sm:text-sm">
            {selected.publicName}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
            {extractReleaseYear(selected.releaseDate)}
          </span>
        </span>
        <ChevronDownIcon
          className={`shrink-0 text-ink-secondary transition-transform duration-200 ${
            open ? "rotate-180 text-ink-primary" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`tm-menu-reveal absolute top-[calc(100%+8px)] z-50 w-full min-w-[270px] overflow-hidden rounded-2xl border border-strong bg-canvas sm:w-80 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {versions.length > 10 ? (
            <div className="border-b border-hairline p-2">
              <div className="flex items-center gap-2 rounded-xl bg-surface px-3 py-1.5">
                <SearchIcon className="shrink-0 text-ink-muted" />
                <input
                  type="search"
                  value={filterText}
                  onChange={(event) => setFilterText(event.target.value)}
                  placeholder="Find a release or year..."
                  aria-label="Filter releases in dropdown"
                  className="w-full bg-transparent text-xs text-ink-primary placeholder:text-ink-muted focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          <div className="max-h-72 overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <div className="px-3 py-5 text-center text-xs text-ink-muted">
                No releases match that filter.
              </div>
            ) : (
              filtered.map((item) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelect(item.id);
                      setOpen(false);
                      setFilterText("");
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-surface text-ink-primary"
                        : "text-ink-primary hover:bg-surface active:bg-well"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <ReleaseEmblem
                        versionId={item.id}
                        versionNumber={item.versionNumber}
                        size="xs"
                        className="bg-well"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium text-ink-primary">
                          {item.publicName}
                        </span>
                        <span className="block truncate font-mono text-[10px] text-ink-muted">
                          {getVersionBadgeLabel(item)} ·{" "}
                          {extractReleaseYear(item.releaseDate)}
                        </span>
                      </span>
                    </span>

                    {isSelected ? (
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${accentBgClass}`}
                      />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
