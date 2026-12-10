interface ReleaseEmblemProps {
  versionId: string;
  versionNumber: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-11 w-11 rounded-xl", svg: 30 },
  md: { box: "h-14 w-14 rounded-2xl", svg: 38 },
  lg: { box: "h-20 w-20 rounded-2xl", svg: 56 },
  xl: { box: "h-36 w-36 rounded-3xl sm:h-44 sm:w-44", svg: 112 },
} as const;

export function ReleaseEmblem({
  versionId,
  versionNumber,
  size = "md",
  className = "",
}: ReleaseEmblemProps) {
  const { box, svg } = SIZE_MAP[size];

  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-surface ${box} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={svg}
        height={svg}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {renderVersionGlyph(versionId, versionNumber)}
      </svg>
    </div>
  );
}

function renderVersionGlyph(versionId: string, versionNumber: string) {
  switch (versionId) {
    case "android-1-0":
      return (
        <>
          <path
            d="M17 33C17 24.5 23.7 18.5 32 18.5C40.3 18.5 47 24.5 47 33H17Z"
            fill="#557A52"
          />
          <path
            d="M24.5 20.2L20.8 13.8M39.5 20.2L43.2 13.8"
            stroke="#557A52"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <circle cx="26.5" cy="27" r="1.8" fill="#FFFFFF" />
          <circle cx="37.5" cy="27" r="1.8" fill="#FFFFFF" />
          <rect x="19" y="36" width="26" height="15" rx="3" fill="#EBF0EA" stroke="#557A52" strokeWidth={2} />
          <text
            x="32"
            y="46.5"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            1.0
          </text>
        </>
      );

    case "android-1-1":
      return (
        <>
          <rect x="15" y="20" width="34" height="28" rx="4" fill="#EFEDE8" stroke="#8C723E" strokeWidth={2} />
          <rect x="15" y="20" width="34" height="10" rx="4" fill="#8C723E" />
          <path d="M22 15L42 15" stroke="#557A52" strokeWidth={2.5} strokeLinecap="round" />
          <circle cx="32" cy="15" r="3" fill="#B35D3E" />
          <path d="M23 38H41" stroke="#CFCBC2" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "android-1-5":
      return (
        <>
          <path
            d="M20 33H44L40 50H24L20 33Z"
            fill="#EFEDE8"
            stroke="#8C723E"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path d="M26 33L27.5 50M32 33V50M38 33L36.5 50" stroke="#CFCBC2" strokeWidth={1.6} />
          <path
            d="M17 32C17 26.5 21.5 23 26.5 23C27.8 18.8 31.6 16.5 35.5 18C38.2 19 39.8 21.2 40.2 23.4C44.2 24.1 47 27.5 47 32H17Z"
            fill="#B35D3E"
          />
          <circle cx="32" cy="14" r="3.2" fill="#557A52" />
        </>
      );

    case "android-1-6":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#EFEDE8" stroke="#8C723E" strokeWidth={2} />
          <circle cx="32" cy="32" r="15.5" stroke="#B35D3E" strokeWidth={7} />
          <circle cx="32" cy="32" r="7" fill="#FFFFFF" stroke="#8C723E" strokeWidth={2} />
          <path d="M26 19L29 21M38 20L36 22M43 32L41 34M21 35L23 33M33 44L35 42" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "android-2-0":
      return (
        <>
          <rect
            x="12"
            y="22"
            width="40"
            height="20"
            rx="10"
            transform="rotate(-14 32 32)"
            fill="#EFEDE8"
            stroke="#5C5C60"
            strokeWidth={2}
          />
          <path
            d="M14 29C22 24 41 21 50 26"
            stroke="#8C723E"
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          <path
            d="M16 37C25 34 40 31 48 34"
            stroke="#B35D3E"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </>
      );

    case "android-2-2":
      return (
        <>
          <path
            d="M22 36H42L35.5 53H28.5L22 36Z"
            fill="#EFEDE8"
            stroke="#8C723E"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <rect x="20" y="30" width="24" height="6" rx="3" fill="#557A52" />
          <rect x="23" y="23" width="18" height="6" rx="3" fill="#779A73" />
          <path d="M27 23C27 17.5 32 13 36 12C35 16 38 19 37 23H27Z" fill="#557A52" />
        </>
      );

    case "android-2-3":
      return (
        <>
          <circle cx="32" cy="19" r="7.5" fill="#8C723E" />
          <rect x="23" y="27.5" width="18" height="15.5" rx="3" fill="#8C723E" />
          <path d="M16 31H48" stroke="#8C723E" strokeWidth={5.5} strokeLinecap="round" />
          <path d="M26.5 42V51M37.5 42V51" stroke="#8C723E" strokeWidth={5.5} strokeLinecap="round" />
          <circle cx="29.5" cy="18" r="1.2" fill="#FFFFFF" />
          <circle cx="34.5" cy="18" r="1.2" fill="#FFFFFF" />
          <path d="M29 22.5H35" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M28 33H36M28 37H36" stroke="#FFFFFF" strokeWidth={1.8} strokeLinecap="round" />
        </>
      );

    case "android-3-0":
      return (
        <>
          <polygon
            points="25,13 33,17.6 33,26.8 25,31.4 17,26.8 17,17.6"
            fill="#EBF0EA"
            stroke="#4B6584"
            strokeWidth={2}
          />
          <polygon
            points="41,22 49,26.6 49,35.8 41,40.4 33,35.8 33,26.6"
            fill="#4B6584"
          />
          <polygon
            points="25,31.4 33,36 33,45.2 25,49.8 17,45.2 17,36"
            fill="#F5F0E4"
            stroke="#8C723E"
            strokeWidth={2}
          />
        </>
      );

    case "android-4-0":
      return (
        <>
          <rect x="14" y="16" width="36" height="9" rx="2.5" fill="#5C5C60" />
          <rect x="16" y="26.5" width="32" height="11" rx="2" fill="#FFFFFF" stroke="#4B6584" strokeWidth={2} />
          <rect x="14" y="39" width="36" height="9" rx="2.5" fill="#5C5C60" />
          <circle cx="22" cy="20.5" r="1" fill="#E6E4DE" />
          <circle cx="32" cy="20.5" r="1" fill="#E6E4DE" />
          <circle cx="42" cy="20.5" r="1" fill="#E6E4DE" />
          <circle cx="22" cy="43.5" r="1" fill="#E6E4DE" />
          <circle cx="32" cy="43.5" r="1" fill="#E6E4DE" />
          <circle cx="42" cy="43.5" r="1" fill="#E6E4DE" />
        </>
      );

    case "android-4-1":
      return (
        <>
          <rect x="15" y="18" width="16" height="25" rx="8" transform="rotate(-12 23 30)" fill="#B35D3E" />
          <rect x="33" y="16" width="16" height="25" rx="8" transform="rotate(14 41 28)" fill="#557A52" />
          <rect x="24" y="26" width="16" height="25" rx="8" fill="#8C723E" />
          <path d="M29 33C29 30.5 31 29.5 33 29.5" stroke="#FFFFFF" strokeWidth={1.8} strokeLinecap="round" />
        </>
      );

    case "android-4-4":
      return (
        <>
          <rect x="13" y="16" width="9" height="32" rx="1.5" fill="#B35D3E" />
          <rect x="24" y="16" width="9" height="32" rx="1.5" fill="#B35D3E" />
          <rect x="35" y="16" width="9" height="32" rx="1.5" fill="#B35D3E" />
          <rect
            x="45"
            y="18"
            width="9"
            height="30"
            rx="1.5"
            transform="rotate(9 49 33)"
            fill="#8C723E"
          />
        </>
      );

    case "android-5-0":
      return (
        <>
          <path d="M32 39V54" stroke="#CFCBC2" strokeWidth={3} strokeLinecap="round" />
          <circle cx="32" cy="26" r="15" fill="#B35D3E" />
          <circle cx="32" cy="26" r="10.5" stroke="#FFFFFF" strokeWidth={2.2} />
          <circle cx="32" cy="26" r="5.5" fill="#8C723E" />
          <circle cx="32" cy="26" r="2.2" fill="#FFFFFF" />
        </>
      );

    case "android-6-0":
      return (
        <>
          <rect
            x="18"
            y="17"
            width="28"
            height="32"
            rx="6"
            transform="rotate(-8 32 33)"
            fill="#FFFFFF"
            stroke="#557A52"
            strokeWidth={2.2}
          />
          <ellipse
            cx="30.5"
            cy="19"
            rx="12"
            ry="4"
            transform="rotate(-8 30.5 19)"
            fill="#EBF0EA"
            stroke="#557A52"
            strokeWidth={1.8}
          />
          <path
            d="M26 39V29L32 34L38 28V39"
            stroke="#557A52"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "android-7-0":
      return (
        <>
          <polygon points="16,46 32,16 48,46" fill="#EFEDE8" stroke="#5C5C60" strokeWidth={2} strokeLinejoin="round" />
          <polygon points="22,46 32,26 42,46" fill="#557A52" />
          <polygon points="27,46 32,35 37,46" fill="#8C723E" />
        </>
      );

    case "android-8-0":
      return (
        <>
          <circle cx="32" cy="32" r="18" fill="#1D1D1F" />
          <circle cx="32" cy="32" r="13.5" stroke="#5C5C60" strokeWidth={1.5} strokeDasharray="2 3" />
          <circle cx="32" cy="32" r="7.5" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="18" stroke="#8C723E" strokeWidth={2} />
        </>
      );

    case "android-9":
      return (
        <>
          <circle cx="30" cy="34" r="17" fill="#F5F0E4" stroke="#8C723E" strokeWidth={2} />
          <path d="M30 34V17A17 17 0 1 1 13.8 39.2L30 34Z" fill="#B35D3E" />
          <path d="M36 28L48 16A17 17 0 0 1 53 31L36 28Z" fill="#557A52" />
        </>
      );

    case "android-10":
      return (
        <>
          <path
            d="M29 19C29 13.8 33.4 10 38.5 10C43.6 10 48 13.8 48 19H29Z"
            fill="#557A52"
          />
          <path d="M33.5 11L31.8 7.8M43.5 11L45.2 7.8" stroke="#557A52" strokeWidth={1.8} strokeLinecap="round" />
          <text
            x="22"
            y="45"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="24"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            1
          </text>
          <circle cx="38.5" cy="36" r="10.5" stroke="#1D1D1F" strokeWidth={4.5} />
        </>
      );

    case "android-11":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#EBF0EA" stroke="#557A52" strokeWidth={2} />
          <circle cx="32" cy="32" r="13.5" stroke="#CFCBC2" strokeWidth={2} />
          <path d="M32 18.5A13.5 13.5 0 1 1 20 26" stroke="#557A52" strokeWidth={3} strokeLinecap="round" />
          <circle cx="20" cy="26" r="3" fill="#B35D3E" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="13"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            11
          </text>
        </>
      );

    case "android-12":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#557A52" />
          <circle cx="32" cy="32" r="14" fill="#EBF0EA" />
          <path d="M32 22V32L38 35" stroke="#557A52" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            12
          </text>
        </>
      );

    case "android-13":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="14" fill="#EBF0EA" stroke="#557A52" strokeWidth={2} />
          <circle cx="32" cy="32" r="13" fill="#557A52" />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            13
          </text>
        </>
      );

    case "android-14":
      return (
        <>
          <polygon
            points="32,10 53,48 11,48"
            fill="#1D1D1F"
            stroke="#8C723E"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <polygon points="32,20 43,43 21,43" fill="#557A52" />
          <text
            x="32"
            y="40.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            14
          </text>
        </>
      );

    case "android-15":
      return (
        <>
          <polygon
            points="14,17 50,17 50,36 32,52 14,36"
            fill="#F5F0E4"
            stroke="#557A52"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <path d="M19 25H45" stroke="#CFCBC2" strokeWidth={1.6} />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="14"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            15
          </text>
        </>
      );

    case "android-16":
      return (
        <>
          <polygon
            points="32,12 50,22 50,42 32,52 14,42 14,22"
            fill="#EBF0EA"
            stroke="#557A52"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <polygon
            points="32,18 44,25 44,39 32,46 20,39 20,25"
            fill="#557A52"
          />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            16
          </text>
        </>
      );

    case "android-17":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#1D1D1F" />
          <circle cx="32" cy="32" r="14.5" stroke="#557A52" strokeWidth={2.5} strokeDasharray="6 3" />
          <circle cx="32" cy="32" r="10.5" fill="#EBF0EA" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            17
          </text>
        </>
      );

    default:
      return (
        <>
          <rect x="14" y="14" width="36" height="36" rx="10" fill="#EFEDE8" stroke="#5C5C60" strokeWidth={2} />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="#1D1D1F"
            fontSize="12"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            {versionNumber}
          </text>
        </>
      );
  }
}
