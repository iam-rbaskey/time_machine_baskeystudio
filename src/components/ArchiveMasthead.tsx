import Link from "next/link";
import { MobileNavMenu } from "@/src/components/MobileNavMenu";
import { OSLogo } from "@/src/components/OSLogo";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import {
  getLiveCategories,
  isCategoryOnlyNavMode,
} from "@/src/data/categories";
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
  const categoryOnly = isCategoryOnlyNavMode();
  const liveCategories = getLiveCategories().map((cat) => ({
    id: cat.id,
    label: cat.label,
    shortLabel: cat.shortLabel,
    href: cat.href,
    span: cat.span,
  }));

  const osItems = catalogs.map((catalog) => ({
    slug: catalog.slug,
    name: catalog.name,
    spanLabel: catalog.spanLabel,
    count: catalog.versions.length,
  }));

  const activeCatalog = catalogs.find((c) => c.slug === activeSlug);
  const activeMobileLabel =
    activeCatalog?.name ?? (activeSlug === "systems" ? "Directory" : "Menu");

  return (
    <header className="sticky top-0 z-30 w-full border-b border-hairline bg-canvas transition-colors duration-200">
      <div className="flex h-14 w-full items-center justify-between gap-2 px-4 sm:px-8 lg:h-16 lg:px-14 xl:px-20">
        <div className="flex min-w-0 flex-col leading-tight lg:flex-row lg:items-center lg:gap-4">
          <Link
            href="/"
            aria-current={activeSlug === "home" ? "page" : undefined}
            className="flex shrink-0 items-center gap-2 text-ink-primary transition-opacity hover:opacity-75"
          >
            <OSLogo slug="timemachine" size={22} className="text-ink-primary" />
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em] sm:text-lg">
              Time Machine
            </span>
          </Link>

          <a
            href="https://baskeys.in"
            target="_blank"
            rel="noopener noreferrer"
            className="truncate pl-[30px] text-[10px] font-medium text-ink-muted transition-colors hover:text-ink-primary lg:hidden"
          >
            A Unit of BASKEYS STUDIO
          </a>
        </div>

        <nav
          aria-label={categoryOnly ? "Archive categories" : "Operating systems"}
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {categoryOnly
            ? liveCategories.map((category) => {
                const isActive =
                  category.id === "operating-systems" &&
                  (activeSlug === "systems" ||
                    catalogs.some((c) => c.slug === activeSlug));
                return (
                  <Link
                    key={category.id}
                    href={category.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative flex shrink-0 items-center py-4 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-ink-primary"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    <span>{category.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-ink-primary"
                      />
                    ) : null}
                  </Link>
                );
              })
            : catalogs.map((catalog) => {
                const isActive = catalog.slug === activeSlug;
                const href = `/os/${catalog.slug}`;
                const isArchived = catalog.status === "archived";
                const accent = getOSAccentClasses(catalog.slug);

                return (
                  <Link
                    key={catalog.slug}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative flex shrink-0 items-center gap-2.5 py-4 text-sm font-medium transition-colors ${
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

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle variant="compact" />
          <MobileNavMenu
            activeSlug={activeSlug}
            activeLabel={activeMobileLabel}
            categoryOnly={categoryOnly}
            categories={liveCategories}
            osItems={osItems}
          />
        </div>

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
            {categoryOnly ? "Directory" : "All Systems"}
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
