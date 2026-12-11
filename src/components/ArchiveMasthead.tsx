import Link from "next/link";
import { OSLogo } from "@/src/components/OSLogo";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import { getOSAccentClasses } from "@/src/lib/archive";
import type { OSCatalog, OSSlug } from "@/src/types/os";

interface ArchiveMastheadProps {
  catalogs: readonly OSCatalog[];
  activeSlug: OSSlug | "systems" | "home";
}

export function ArchiveMasthead({
  catalogs,
  activeSlug,
}: ArchiveMastheadProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-hairline bg-canvas transition-colors duration-200">
      <div className="flex w-full flex-col px-4 sm:px-8 lg:h-16 lg:flex-row lg:items-center lg:justify-between lg:px-14 xl:px-20">
        <div className="flex h-14 items-center justify-between gap-2 lg:h-auto">
          <Link
            href="/"
            aria-current={activeSlug === "home" ? "page" : undefined}
            className="flex shrink-0 items-center gap-2 text-ink-primary transition-opacity hover:opacity-75 sm:gap-2.5"
          >
            <OSLogo slug="timemachine" size={24} className="text-ink-primary" />
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em] sm:text-lg">
              Time Machine
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href="https://baskeys.in"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[11px] font-medium text-ink-secondary transition-colors hover:text-ink-primary sm:text-xs"
            >
              A Unit of BASKEYS STUDIO
            </a>
            <ThemeToggle variant="compact" />
          </div>
        </div>

        <nav
          aria-label="Operating systems"
          className="flex items-center gap-5 overflow-x-auto border-t border-hairline py-2.5 sm:gap-6 lg:gap-6 lg:border-t-0 lg:py-0 xl:gap-8"
        >
          <Link
            href="/systems"
            aria-current={activeSlug === "systems" ? "page" : undefined}
            className={`relative shrink-0 py-1 text-sm font-medium transition-colors lg:hidden ${
              activeSlug === "systems"
                ? "text-ink-primary"
                : "text-ink-secondary hover:text-ink-primary"
            }`}
          >
            <span>Systems</span>
            {activeSlug === "systems" ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-ink-primary"
              />
            ) : null}
          </Link>

          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-hairline lg:hidden"
          />

          {catalogs.map((catalog) => {
            const isActive = catalog.slug === activeSlug;
            const href = `/os/${catalog.slug}`;
            const isArchived = catalog.status === "archived";
            const accent = getOSAccentClasses(catalog.slug);

            return (
              <Link
                key={catalog.slug}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex shrink-0 items-center gap-2.5 py-1 text-sm font-medium transition-colors lg:py-4 ${
                  isActive
                    ? "text-ink-primary"
                    : isArchived
                      ? "text-ink-secondary hover:text-ink-primary"
                      : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                <OSLogo
                  slug={catalog.slug}
                  size={22}
                  className={`transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                    isActive && isArchived
                      ? accent.text
                      : isActive
                        ? "text-ink-primary"
                        : "text-current"
                  }`}
                />
                <span>{catalog.name}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] ${
                      isArchived ? accent.bg : "bg-ink-primary"
                    }`}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          <Link
            href="/systems"
            aria-current={activeSlug === "systems" ? "page" : undefined}
            className={`whitespace-nowrap text-sm font-medium transition-colors ${
              activeSlug === "systems"
                ? "text-ink-primary underline decoration-2 underline-offset-8"
                : "text-ink-secondary hover:text-ink-primary"
            }`}
          >
            All Systems
          </Link>

          <a
            href="https://baskeys.in"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
          >
            A Unit of BASKEYS STUDIO
          </a>

          <ThemeToggle variant="segmented" />
        </div>
      </div>
    </header>
  );
}
