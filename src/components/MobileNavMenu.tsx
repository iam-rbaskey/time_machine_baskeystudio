"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/src/components/Icons";
import { OSLogo } from "@/src/components/OSLogo";
import { getOSAccentClasses } from "@/src/lib/archive";
import type { OSSlug } from "@/src/types/os";

export interface MobileNavOSItem {
  slug: OSSlug;
  name: string;
  spanLabel: string;
  count: number;
}

export interface MobileNavCategoryItem {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  span: string;
}

interface MobileNavMenuProps {
  activeSlug: OSSlug | "systems" | "home";
  activeLabel: string;
  categoryOnly: boolean;
  categories: readonly MobileNavCategoryItem[];
  osItems: readonly MobileNavOSItem[];
}

export function MobileNavMenu({
  activeSlug,
  activeLabel,
  categoryOnly,
  categories,
  osItems,
}: MobileNavMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-sheet"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 text-xs font-medium text-ink-primary transition-colors active:bg-well"
      >
        {open ? (
          <CloseIcon className="h-[14px] w-[14px]" />
        ) : (
          <MenuIcon className="h-[14px] w-[14px]" />
        )}
        <span>{open ? "Close" : activeLabel}</span>
      </button>

      {open ? (
        <div
          id="mobile-nav-sheet"
          className="tm-menu-reveal fixed inset-x-0 top-14 z-40 border-b border-hairline bg-canvas px-4 py-4 sm:px-8 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {categoryOnly ? (
              <div>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Archive Categories
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={cat.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-2xl bg-surface px-4 py-2.5 text-sm font-medium text-ink-primary active:bg-well"
                    >
                      <span>{cat.label}</span>
                      <span className="font-mono text-xs text-ink-muted">
                        {cat.span}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  <span>Operating Systems</span>
                  <Link
                    href="/systems"
                    onClick={() => setOpen(false)}
                    className="text-ink-primary underline underline-offset-4"
                  >
                    All Systems
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {osItems.map((item) => {
                    const isActive = item.slug === activeSlug;
                    const accent = getOSAccentClasses(item.slug);
                    return (
                      <Link
                        key={item.slug}
                        href={`/os/${item.slug}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-[48px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors active:bg-well ${
                          isActive
                            ? "border-ink-primary bg-surface text-ink-primary"
                            : "border-transparent bg-surface text-ink-primary"
                        }`}
                      >
                        <OSLogo
                          slug={item.slug}
                          size={20}
                          className={isActive ? accent.text : "text-ink-secondary"}
                        />
                        <div className="min-w-0">
                          <div className="truncate font-display text-xs font-semibold text-ink-primary">
                            {item.name}
                          </div>
                          <div className="font-mono text-[10px] text-ink-muted">
                            {item.count} entries
                          </div>
                        </div>
                      </Link>
                    );
                  })}

                  <Link
                    href="/systems"
                    onClick={() => setOpen(false)}
                    aria-current={activeSlug === "systems" ? "page" : undefined}
                    className={`flex min-h-[48px] items-center justify-between rounded-2xl border px-3.5 py-2 text-xs font-semibold transition-colors active:bg-well ${
                      activeSlug === "systems"
                        ? "border-ink-primary bg-surface text-ink-primary"
                        : "border-transparent bg-surface text-ink-secondary"
                    }`}
                  >
                    <span>All Systems Directory</span>
                  </Link>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-hairline pt-3 text-xs text-ink-muted">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="font-medium text-ink-primary"
              >
                Home Overview
              </Link>
              <a
                href="https://baskeys.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-secondary hover:text-ink-primary"
              >
                A Unit of BASKEYS STUDIO
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
