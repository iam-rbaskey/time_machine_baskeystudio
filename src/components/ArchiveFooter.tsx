import Link from "next/link";

interface ArchiveFooterProps {
  contextLabel?: string;
}

export function ArchiveFooter({
  contextLabel = "Technology & Operating System Archive",
}: ArchiveFooterProps) {
  return (
    <footer className="border-t border-hairline bg-surface transition-colors duration-200">
      <div className="flex w-full flex-col gap-4 px-4 py-6 text-xs text-ink-muted sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14 xl:px-20">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-ink-primary">Time Machine</span>
          <span aria-hidden="true">·</span>
          <span>{contextLabel}</span>
          <span aria-hidden="true">·</span>
          <a
            href="https://baskeys.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-primary underline decoration-strong underline-offset-4 transition-colors hover:text-accent-android"
          >
            A Unit of BASKEYS STUDIO
          </a>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5"
        >
          <Link href="/" className="transition-colors hover:text-ink-primary">
            Home
          </Link>
          <Link
            href="/os/android"
            className="transition-colors hover:text-ink-primary"
          >
            Android
          </Link>
          <Link
            href="/os/ios"
            className="transition-colors hover:text-ink-primary"
          >
            iOS
          </Link>
          <Link
            href="/os/windows"
            className="transition-colors hover:text-ink-primary"
          >
            Windows
          </Link>
          <Link
            href="/os/macos"
            className="transition-colors hover:text-ink-primary"
          >
            macOS
          </Link>
          <Link
            href="/os/linux"
            className="transition-colors hover:text-ink-primary"
          >
            Linux
          </Link>
          <Link
            href="/systems"
            className="transition-colors hover:text-ink-primary"
          >
            All Archives
          </Link>
          <a
            href="https://baskeys.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-secondary transition-colors hover:text-ink-primary"
          >
            baskeys.in
          </a>
        </nav>
      </div>
    </footer>
  );
}
