import type { OSSlug } from "@/src/types/os";

interface OSLogoProps {
  slug: OSSlug | "timemachine";
  size?: number;
  className?: string;
}

export function OSLogo({ slug, size = 18, className = "" }: OSLogoProps) {
  switch (slug) {
    case "timemachine":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7V12L15.5 14" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 5.5L7 7" strokeLinecap="round" />
        </svg>
      );

    case "android":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M5 17C5 12.6 8.1 9.5 12 9.5C15.9 9.5 19 12.6 19 17H5Z"
            fill="currentColor"
          />
          <path
            d="M8.5 10.2L6.6 7M15.5 10.2L17.4 7"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
          />
          <circle cx="9.6" cy="14" r="0.9" fill="var(--bg-canvas)" />
          <circle cx="14.4" cy="14" r="0.9" fill="var(--bg-canvas)" />
        </svg>
      );

    case "ios":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className={className}
          aria-hidden="true"
        >
          <rect x="6.5" y="3" width="11" height="18" rx="2.5" />
          <path d="M10.5 18H13.5" strokeLinecap="round" />
        </svg>
      );

    case "windows":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="7.2" height="7.2" rx="1" />
          <rect x="12.8" y="4" width="7.2" height="7.2" rx="1" />
          <rect x="4" y="12.8" width="7.2" height="7.2" rx="1" />
          <rect x="12.8" y="12.8" width="7.2" height="7.2" rx="1" />
        </svg>
      );

    case "macos":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="4" width="17" height="16" rx="3" />
          <path d="M12.2 4C11.4 9.5 11.4 14.5 12.2 20" />
          <path d="M8.5 9.2V10.4M15.5 9.2V10.4" strokeLinecap="round" />
          <path d="M8.5 14.5C9.7 15.8 14.3 15.8 15.5 14.5" strokeLinecap="round" />
        </svg>
      );

    case "linux":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <path d="M8 9.5L11 12L8 14.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 14.5H16" strokeLinecap="round" />
        </svg>
      );
  }
}
