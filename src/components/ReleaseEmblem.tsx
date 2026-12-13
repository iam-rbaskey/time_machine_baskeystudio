interface ReleaseEmblemProps {
  versionId: string;
  versionNumber: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP = {
  xs: { box: "h-7 w-7 rounded-lg", svg: 20 },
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
      className={`flex shrink-0 items-center justify-center bg-surface transition-colors duration-200 ${box} ${className}`}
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
          <circle cx="26.5" cy="27" r="1.8" fill="var(--emblem-on-solid)" />
          <circle cx="37.5" cy="27" r="1.8" fill="var(--emblem-on-solid)" />
          <rect x="19" y="36" width="26" height="15" rx="3" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <text
            x="32"
            y="46.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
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
          <rect x="15" y="20" width="34" height="28" rx="4" fill="var(--emblem-stone)" stroke="#8C723E" strokeWidth={2} />
          <rect x="15" y="20" width="34" height="10" rx="4" fill="#8C723E" />
          <path d="M22 15L42 15" stroke="#557A52" strokeWidth={2.5} strokeLinecap="round" />
          <circle cx="32" cy="15" r="3" fill="#B35D3E" />
          <path d="M23 38H41" stroke="var(--emblem-rib)" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "android-1-5":
      return (
        <>
          <path
            d="M20 33H44L40 50H24L20 33Z"
            fill="var(--emblem-stone)"
            stroke="#8C723E"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path d="M26 33L27.5 50M32 33V50M38 33L36.5 50" stroke="var(--emblem-rib)" strokeWidth={1.6} />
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
          <circle cx="32" cy="32" r="19" fill="var(--emblem-stone)" stroke="#8C723E" strokeWidth={2} />
          <circle cx="32" cy="32" r="15.5" stroke="#B35D3E" strokeWidth={7} />
          <circle cx="32" cy="32" r="7" fill="var(--emblem-paper)" stroke="#8C723E" strokeWidth={2} />
          <path d="M26 19L29 21M38 20L36 22M43 32L41 34M21 35L23 33M33 44L35 42" stroke="var(--emblem-on-solid)" strokeWidth={2} strokeLinecap="round" />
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
            fill="var(--emblem-stone)"
            stroke="var(--emblem-mid)"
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
            fill="var(--emblem-stone)"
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
          <circle cx="29.5" cy="18" r="1.2" fill="var(--emblem-on-solid)" />
          <circle cx="34.5" cy="18" r="1.2" fill="var(--emblem-on-solid)" />
          <path d="M29 22.5H35" stroke="var(--emblem-on-solid)" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M28 33H36M28 37H36" stroke="var(--emblem-on-solid)" strokeWidth={1.8} strokeLinecap="round" />
        </>
      );

    case "android-3-0":
      return (
        <>
          <polygon
            points="25,13 33,17.6 33,26.8 25,31.4 17,26.8 17,17.6"
            fill="var(--accent-android-soft)"
            stroke="#4B6584"
            strokeWidth={2}
          />
          <polygon
            points="41,22 49,26.6 49,35.8 41,40.4 33,35.8 33,26.6"
            fill="#4B6584"
          />
          <polygon
            points="25,31.4 33,36 33,45.2 25,49.8 17,45.2 17,36"
            fill="var(--accent-spec-soft)"
            stroke="#8C723E"
            strokeWidth={2}
          />
        </>
      );

    case "android-4-0":
      return (
        <>
          <rect x="14" y="16" width="36" height="9" rx="2.5" fill="var(--emblem-mid)" />
          <rect x="16" y="26.5" width="32" height="11" rx="2" fill="var(--emblem-paper)" stroke="#4B6584" strokeWidth={2} />
          <rect x="14" y="39" width="36" height="9" rx="2.5" fill="var(--emblem-mid)" />
          <circle cx="22" cy="20.5" r="1" fill="var(--emblem-subtle)" />
          <circle cx="32" cy="20.5" r="1" fill="var(--emblem-subtle)" />
          <circle cx="42" cy="20.5" r="1" fill="var(--emblem-subtle)" />
          <circle cx="22" cy="43.5" r="1" fill="var(--emblem-subtle)" />
          <circle cx="32" cy="43.5" r="1" fill="var(--emblem-subtle)" />
          <circle cx="42" cy="43.5" r="1" fill="var(--emblem-subtle)" />
        </>
      );

    case "android-4-1":
      return (
        <>
          <rect x="15" y="18" width="16" height="25" rx="8" transform="rotate(-12 23 30)" fill="#B35D3E" />
          <rect x="33" y="16" width="16" height="25" rx="8" transform="rotate(14 41 28)" fill="#557A52" />
          <rect x="24" y="26" width="16" height="25" rx="8" fill="#8C723E" />
          <path d="M29 33C29 30.5 31 29.5 33 29.5" stroke="var(--emblem-on-solid)" strokeWidth={1.8} strokeLinecap="round" />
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
          <path d="M32 39V54" stroke="var(--emblem-rib)" strokeWidth={3} strokeLinecap="round" />
          <circle cx="32" cy="26" r="15" fill="#B35D3E" />
          <circle cx="32" cy="26" r="10.5" stroke="var(--emblem-on-solid)" strokeWidth={2.2} />
          <circle cx="32" cy="26" r="5.5" fill="#8C723E" />
          <circle cx="32" cy="26" r="2.2" fill="var(--emblem-on-solid)" />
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
            fill="var(--emblem-paper)"
            stroke="#557A52"
            strokeWidth={2.2}
          />
          <ellipse
            cx="30.5"
            cy="19"
            rx="12"
            ry="4"
            transform="rotate(-8 30.5 19)"
            fill="var(--accent-android-soft)"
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
          <polygon points="16,46 32,16 48,46" fill="var(--emblem-stone)" stroke="var(--emblem-mid)" strokeWidth={2} strokeLinejoin="round" />
          <polygon points="22,46 32,26 42,46" fill="#557A52" />
          <polygon points="27,46 32,35 37,46" fill="#8C723E" />
        </>
      );

    case "android-8-0":
      return (
        <>
          <circle cx="32" cy="32" r="18" fill="var(--emblem-bezel)" />
          <circle cx="32" cy="32" r="13.5" stroke="var(--emblem-mid)" strokeWidth={1.5} strokeDasharray="2 3" />
          <circle cx="32" cy="32" r="7.5" fill="var(--emblem-on-solid)" />
          <circle cx="32" cy="32" r="18" stroke="#8C723E" strokeWidth={2} />
        </>
      );

    case "android-9":
      return (
        <>
          <circle cx="30" cy="34" r="17" fill="var(--accent-spec-soft)" stroke="#8C723E" strokeWidth={2} />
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
            fill="var(--emblem-ink)"
            fontSize="24"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            1
          </text>
          <circle cx="38.5" cy="36" r="10.5" stroke="var(--emblem-ink)" strokeWidth={4.5} />
        </>
      );

    case "android-11":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <circle cx="32" cy="32" r="13.5" stroke="var(--emblem-rib)" strokeWidth={2} />
          <path d="M32 18.5A13.5 13.5 0 1 1 20 26" stroke="#557A52" strokeWidth={3} strokeLinecap="round" />
          <circle cx="20" cy="26" r="3" fill="#B35D3E" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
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
          <circle cx="32" cy="32" r="14" fill="var(--accent-android-soft)" />
          <path d="M32 22V32L38 35" stroke="#557A52" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="var(--emblem-ink)"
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
          <rect x="13" y="13" width="38" height="38" rx="14" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <circle cx="32" cy="32" r="13" fill="#557A52" />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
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
            fill="var(--emblem-ink)"
            stroke="#8C723E"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <polygon points="32,20 43,43 21,43" fill="#557A52" />
          <text
            x="32"
            y="40.5"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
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
            fill="var(--accent-spec-soft)"
            stroke="#557A52"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <path d="M19 25H45" stroke="var(--emblem-rib)" strokeWidth={1.6} />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="var(--emblem-ink)"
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
            fill="var(--accent-android-soft)"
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
            fill="var(--emblem-on-solid)"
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
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <circle cx="32" cy="32" r="14.5" stroke="#557A52" strokeWidth={2.5} strokeDasharray="6 3" />
          <circle cx="32" cy="32" r="10.5" fill="var(--accent-android-soft)" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            17
          </text>
        </>
      );

    case "ios-1":
      return (
        <>
          <rect x="20" y="10" width="24" height="44" rx="5" fill="var(--emblem-bezel)" />
          <rect x="22.5" y="15" width="19" height="29" rx="1.5" fill="var(--emblem-well)" />
          <circle cx="32" cy="49" r="2.2" fill="var(--ink-muted)" />
          <text
            x="32"
            y="33"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            1
          </text>
        </>
      );

    case "ios-2":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="10" fill="#4B6584" />
          <path
            d="M32 20L22.5 42M32 20L41.5 42M24 36H40"
            stroke="var(--emblem-on-solid)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "ios-3":
      return (
        <>
          <rect x="16" y="15" width="22" height="26" rx="4" fill="var(--emblem-well)" stroke="#4B6584" strokeWidth={2} />
          <rect x="26" y="23" width="22" height="26" rx="4" fill="var(--emblem-paper)" stroke="var(--emblem-ink)" strokeWidth={2} />
          <path d="M31 32H43M31 38H39" stroke="#4B6584" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "ios-4":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="10" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <rect x="20" y="20" width="9.5" height="9.5" rx="2.5" fill="#4B6584" />
          <rect x="34.5" y="20" width="9.5" height="9.5" rx="2.5" fill="#557A52" />
          <rect x="20" y="34.5" width="9.5" height="9.5" rx="2.5" fill="#8C723E" />
          <rect x="34.5" y="34.5" width="9.5" height="9.5" rx="2.5" fill="var(--emblem-ink)" />
        </>
      );

    case "ios-5":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <circle cx="32" cy="32" r="13.5" stroke="#4B6584" strokeWidth={2} />
          <path
            d="M21 32C25 25 29 39 32 32C35 25 39 39 43 32"
            stroke="var(--emblem-on-solid)"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </>
      );

    case "ios-6":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="10" fill="var(--accent-spec-soft)" stroke="#8C723E" strokeWidth={2} />
          <path d="M23 41V25C23 22.8 24.8 21 27 21H39" stroke="#4B6584" strokeWidth={3} strokeLinecap="round" />
          <path d="M35 16L41 21L35 26" stroke="#4B6584" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23" cy="41" r="3" fill="#B35D3E" />
        </>
      );

    case "ios-7":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--emblem-paper)" stroke="#4B6584" strokeWidth={2} />
          <path
            d="M23 22H41L29 44"
            stroke="var(--emblem-ink)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "ios-8":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--emblem-paper)" stroke="#B35D3E" strokeWidth={2} />
          <path
            d="M32 42C32 42 20 34.8 20 26.5C20 23.2 22.6 20.8 25.8 20.8C28.1 20.8 30.3 22.1 32 24.4C33.7 22.1 35.9 20.8 38.2 20.8C41.4 20.8 44 23.2 44 26.5C44 34.8 32 42 32 42Z"
            fill="#B35D3E"
          />
        </>
      );

    case "ios-9":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <circle cx="32" cy="32" r="11" stroke="#4B6584" strokeWidth={1.8} />
          <circle cx="32" cy="32" r="5" fill="#4B6584" />
        </>
      );

    case "ios-10":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="#557A52" />
          <path
            d="M21 29C21 23.8 25.9 20 32 20C38.1 20 43 23.8 43 29C43 34.2 38.1 38 32 38C30.3 38 28.7 37.7 27.2 37.1L22 41L23.8 35.1C22 33.5 21 31.4 21 29Z"
            fill="var(--emblem-on-solid)"
          />
        </>
      );

    case "ios-11":
      return (
        <>
          <rect x="20" y="10" width="24" height="44" rx="5.5" fill="var(--emblem-paper)" stroke="var(--emblem-ink)" strokeWidth={2.2} />
          <path d="M27 10V13.5C27 14.3 27.7 15 28.5 15H35.5C36.3 15 37 14.3 37 13.5V10" fill="var(--emblem-ink)" />
          <path d="M27 49.5H37" stroke="var(--emblem-ink)" strokeWidth={2.2} strokeLinecap="round" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#4B6584"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            11
          </text>
        </>
      );

    case "ios-12":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M25 20H39L32 32L39 44H25L32 32L25 20Z" fill="#4B6584" />
        </>
      );

    case "ios-13":
      return (
        <>
          <circle cx="32" cy="32" r="18.5" fill="var(--emblem-paper)" stroke="var(--emblem-ink)" strokeWidth={2.2} />
          <path d="M32 13.5A18.5 18.5 0 0 1 32 50.5Z" fill="var(--emblem-ink)" />
          <text
            x="23.5"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            1
          </text>
          <text
            x="40.5"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-paper)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            3
          </text>
        </>
      );

    case "ios-14":
      return (
        <>
          <rect x="14" y="14" width="16" height="16" rx="4.5" fill="#4B6584" />
          <rect x="34" y="14" width="16" height="16" rx="4.5" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <rect x="14" y="34" width="36" height="16" rx="4.5" fill="var(--emblem-bezel)" />
          <text
            x="32"
            y="45.5"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            14
          </text>
        </>
      );

    case "ios-15":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M21 24V20H25M39 20H43V24M21 40V44H25M39 44H43V40" stroke="var(--emblem-ink)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#4B6584"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            15
          </text>
        </>
      );

    case "ios-16":
      return (
        <>
          <rect x="20" y="10" width="24" height="44" rx="5.5" fill="var(--emblem-paper)" stroke="#4B6584" strokeWidth={2} />
          <rect x="27" y="13.5" width="10" height="3.2" rx="1.6" fill="var(--emblem-ink)" />
          <text
            x="32"
            y="34"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            16
          </text>
          <rect x="24" y="39" width="16" height="6" rx="2" fill="var(--accent-ios-soft)" />
        </>
      );

    case "ios-17":
      return (
        <>
          <rect x="10" y="20" width="44" height="24" rx="5.5" fill="var(--emblem-bezel)" />
          <rect x="14" y="24" width="16" height="16" rx="3" fill="#B35D3E" />
          <text
            x="40.5"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            17
          </text>
        </>
      );

    case "ios-18":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--emblem-bezel)" />
          <rect x="19" y="19" width="11" height="11" rx="3" fill="#4B6584" />
          <rect x="34" y="19" width="11" height="11" rx="3" fill="#557A52" />
          <rect x="19" y="34" width="11" height="11" rx="3" fill="#8C723E" />
          <text
            x="39.5"
            y="43"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="9"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            18
          </text>
        </>
      );

    case "ios-26":
      return (
        <>
          <rect x="12" y="12" width="40" height="40" rx="14" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <rect x="17" y="17" width="30" height="30" rx="10" fill="var(--emblem-paper)" stroke="#8C9DB2" strokeWidth={1.5} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            26
          </text>
        </>
      );

    case "ios-27":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <circle cx="32" cy="32" r="14" stroke="#4B6584" strokeWidth={2.5} />
          <circle cx="32" cy="32" r="10" fill="var(--accent-ios-soft)" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="13"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            27
          </text>
        </>
      );

    case "win-1-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="3" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M13 32H51M32 13V51" stroke="#4F6D7A" strokeWidth={2} />
          <rect x="16" y="16" width="13" height="13" fill="var(--accent-windows-soft)" />
          <rect x="35" y="35" width="13" height="13" fill="#4F6D7A" />
        </>
      );

    case "win-2-0":
      return (
        <>
          <rect x="13" y="13" width="26" height="26" rx="3" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <rect x="25" y="25" width="26" height="26" rx="3" fill="var(--emblem-paper)" stroke="var(--emblem-ink)" strokeWidth={2} />
          <path d="M25 32H51" stroke="var(--emblem-ink)" strokeWidth={1.8} />
        </>
      );

    case "win-3-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="4" fill="var(--emblem-bezel)" />
          <rect x="18" y="18" width="12.5" height="12.5" fill="#B35D3E" />
          <rect x="33.5" y="18" width="12.5" height="12.5" fill="#557A52" />
          <rect x="18" y="33.5" width="12.5" height="12.5" fill="#4F6D7A" />
          <rect x="33.5" y="33.5" width="12.5" height="12.5" fill="#8C723E" />
        </>
      );

    case "win-3-1":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="4" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={2} />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="19"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Aa
          </text>
          <path d="M18 44H46" stroke="#4F6D7A" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "win-nt-3-1":
      return (
        <>
          <rect x="14" y="12" width="36" height="40" rx="4" fill="var(--emblem-bezel)" />
          <path d="M21 20H43M21 26H43" stroke="#4F6D7A" strokeWidth={2.5} strokeLinecap="round" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            NT
          </text>
        </>
      );

    case "win-95":
      return (
        <>
          <path d="M15 21C22 17 26 17 31 20V31H15V21Z" fill="#B35D3E" />
          <path d="M33 21C38 24 43 24 49 20V31H33V21Z" fill="#557A52" />
          <path d="M15 33H31V44C26 41 22 41 15 45V33Z" fill="#4F6D7A" />
          <path d="M33 33H49V44C43 48 38 48 33 44V33Z" fill="#8C723E" />
        </>
      );

    case "win-nt-4-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="5" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <rect x="19" y="19" width="11" height="11" fill="#4F6D7A" />
          <rect x="34" y="19" width="11" height="11" fill="var(--emblem-ink)" />
          <text
            x="32"
            y="44"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            NT4
          </text>
        </>
      );

    case "win-98":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M19 25C25 22 28 22 31 24V31H19V25Z" fill="#B35D3E" />
          <path d="M33 25C36 27 40 27 45 24V31H33V25Z" fill="#557A52" />
          <path d="M19 33H31V40C28 38 25 38 19 41V33Z" fill="#4F6D7A" />
          <path d="M33 33H45V40C40 43 36 43 33 40V33Z" fill="#8C723E" />
        </>
      );

    case "win-2000":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="6" fill="#4F6D7A" />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            2000
          </text>
        </>
      );

    case "win-me":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="7" fill="var(--accent-spec-soft)" stroke="#8C723E" strokeWidth={2} />
          <path d="M22 25A11 11 0 1 1 22 39" stroke="#4F6D7A" strokeWidth={2.5} strokeLinecap="round" />
          <path d="M20 21V26H25" stroke="#4F6D7A" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="34"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            Me
          </text>
        </>
      );

    case "win-xp":
      return (
        <>
          <path d="M15 20C21 15 27 16 31 19L29 31H13L15 20Z" fill="#B35D3E" />
          <path d="M33 19C39 22 44 23 50 18L48 31H31L33 19Z" fill="#557A52" />
          <path d="M13 33H29L27 45C22 42 17 42 11 46L13 33Z" fill="#4F6D7A" />
          <path d="M31 33H48L46 44C40 48 35 48 29 45L31 33Z" fill="#8C723E" />
        </>
      );

    case "win-vista":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" stroke="#4F6D7A" strokeWidth={2.5} />
          <circle cx="32" cy="32" r="14" fill="var(--accent-windows-soft)" />
          <rect x="22" y="22" width="9" height="9" rx="1.5" fill="#B35D3E" />
          <rect x="33" y="22" width="9" height="9" rx="1.5" fill="#557A52" />
          <rect x="22" y="33" width="9" height="9" rx="1.5" fill="#4F6D7A" />
          <rect x="33" y="33" width="9" height="9" rx="1.5" fill="#8C723E" />
        </>
      );

    case "win-7":
      return (
        <>
          <rect x="13" y="14" width="38" height="36" rx="6" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <rect x="13" y="40" width="38" height="10" rx="2" fill="#4F6D7A" />
          <text
            x="32"
            y="34"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="16"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            7
          </text>
        </>
      );

    case "win-8":
      return (
        <>
          <polygon points="15,21 30,19 30,31 15,31" fill="#4F6D7A" />
          <polygon points="33,18.5 49,16 49,31 33,31" fill="#4F6D7A" />
          <polygon points="15,33 30,33 30,45 15,43" fill="#4F6D7A" />
          <polygon points="33,33 49,33 49,48 33,45.5" fill="#4F6D7A" />
        </>
      );

    case "win-8-1":
      return (
        <>
          <polygon points="15,21 30,19 30,31 15,31" fill="#4F6D7A" />
          <polygon points="33,18.5 49,16 49,31 33,31" fill="#4F6D7A" />
          <polygon points="15,33 30,33 30,45 15,43" fill="var(--emblem-ink)" />
          <polygon points="33,33 49,33 49,48 33,45.5" fill="#4F6D7A" />
        </>
      );

    case "win-10":
      return (
        <>
          <polygon points="14,20 29,18 29,31 14,31" fill="var(--emblem-ink)" />
          <polygon points="32,17.5 50,15 50,31 32,31" fill="#4F6D7A" />
          <polygon points="14,33 29,33 29,46 14,44" fill="#4F6D7A" />
          <polygon points="32,33 50,33 50,49 32,46.5" fill="var(--emblem-ink)" />
        </>
      );

    case "win-11":
      return (
        <>
          <rect x="14" y="14" width="16.5" height="16.5" rx="1.5" fill="#4F6D7A" />
          <rect x="33.5" y="14" width="16.5" height="16.5" rx="1.5" fill="#4F6D7A" />
          <rect x="14" y="33.5" width="16.5" height="16.5" rx="1.5" fill="#4F6D7A" />
          <rect x="33.5" y="33.5" width="16.5" height="16.5" rx="1.5" fill="#4F6D7A" />
        </>
      );

    case "mac-system-1":
      return (
        <>
          <rect x="17" y="11" width="30" height="42" rx="4" fill="var(--emblem-stone)" stroke="var(--emblem-mid)" strokeWidth={2} />
          <rect x="21" y="15" width="22" height="17" rx="2" fill="var(--emblem-well)" stroke="var(--emblem-ink)" strokeWidth={1.6} />
          <path d="M27.5 21V22.5M36.5 21V22.5" stroke="var(--emblem-ink)" strokeWidth={2} strokeLinecap="round" />
          <path d="M28 26.5C29.5 28.2 34.5 28.2 36 26.5" stroke="var(--emblem-ink)" strokeWidth={1.7} strokeLinecap="round" />
          <rect x="30" y="38" width="12" height="2.4" rx="1.2" fill="var(--emblem-ink)" />
          <circle cx="22.5" cy="46" r="1.4" fill="#6B5B73" />
        </>
      );

    case "mac-system-6":
      return (
        <>
          <rect x="14" y="14" width="36" height="36" rx="4" fill="var(--emblem-paper)" stroke="var(--emblem-ink)" strokeWidth={2} />
          <path d="M14 22H50" stroke="var(--emblem-ink)" strokeWidth={1.8} />
          <circle cx="19" cy="18" r="1.4" fill="var(--emblem-ink)" />
          <rect x="19" y="27" width="12" height="16" rx="1.5" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={1.6} />
          <rect x="34" y="27" width="11" height="16" rx="1.5" fill="var(--emblem-well)" />
        </>
      );

    case "mac-system-7":
      return (
        <>
          <rect x="14" y="14" width="36" height="36" rx="7" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M33 14H43C46.9 14 50 17.1 50 21V43C50 46.9 46.9 50 43 50H31C30 40 30 28 33 14Z" fill="#4B6584" />
          <path d="M24 25V28M40 25V28" stroke="var(--emblem-ink)" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M24 38.5C28 42.5 36 42.5 40 38.5" stroke="var(--emblem-ink)" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "mac-os-8":
      return (
        <>
          <rect x="13" y="14" width="38" height="36" rx="3" fill="var(--emblem-stone)" stroke="var(--emblem-mid)" strokeWidth={2} />
          <path d="M13 23H51" stroke="var(--emblem-mid)" strokeWidth={1.8} />
          <rect x="17" y="17" width="4" height="3" fill="var(--emblem-ink)" />
          <text
            x="32"
            y="42.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="16"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            8
          </text>
        </>
      );

    case "mac-os-9":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-macos-soft)" stroke="var(--accent-macos)" strokeWidth={2} />
          <path d="M21 19H43" stroke="#B35D3E" strokeWidth={2} strokeLinecap="round" />
          <text
            x="32"
            y="40.5"
            textAnchor="middle"
            fill="var(--accent-macos)"
            fontSize="20"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            9
          </text>
        </>
      );

    case "mac-os-x-10-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M22 21L42 43M42 21L22 43" stroke="#4B6584" strokeWidth={4.5} strokeLinecap="round" />
        </>
      );

    case "mac-os-x-10-1":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M23 22L41 42M41 22L23 42" stroke="#4F6D7A" strokeWidth={4} strokeLinecap="round" />
          <circle cx="44" cy="20" r="3" fill="#4B6584" />
        </>
      );

    case "mac-os-x-10-2":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-bezel)" stroke="#8C723E" strokeWidth={2} />
          <path d="M23 22L41 42M41 22L23 42" stroke="#8C723E" strokeWidth={4.2} strokeLinecap="round" />
          <circle cx="20" cy="44" r="2" fill="var(--emblem-on-solid)" />
        </>
      );

    case "mac-os-x-10-3":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="6" fill="var(--emblem-bezel)" />
          <rect x="17" y="17" width="30" height="30" rx="3" fill="var(--emblem-stone)" />
          <path d="M24 24L40 40M40 24L24 40" stroke="var(--emblem-ink)" strokeWidth={4} strokeLinecap="round" />
        </>
      );

    case "mac-os-x-10-4":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--emblem-bezel)" stroke="#4B6584" strokeWidth={2} />
          <path d="M22 22L42 42M42 22L22 42" stroke="#4B6584" strokeWidth={3.8} strokeLinecap="round" />
          <circle cx="32" cy="32" r="7" fill="var(--emblem-paper)" stroke="#8C723E" strokeWidth={2} />
        </>
      );

    case "mac-os-x-10-5":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" stroke="#6B5B73" strokeWidth={2} />
          <path d="M23 23L41 41M41 23L23 41" stroke="var(--emblem-on-solid)" strokeWidth={3.6} strokeLinecap="round" />
          <circle cx="45" cy="19" r="2.2" fill="#8C723E" />
        </>
      );

    case "mac-os-x-10-6":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M22 22L42 42M42 22L22 42" stroke="#4F6D7A" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M32 18V46M18 32H46" stroke="var(--emblem-mid)" strokeWidth={1.6} strokeLinecap="round" />
        </>
      );

    case "mac-os-x-10-7":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-spec-soft)" stroke="#8C723E" strokeWidth={2} />
          <rect x="19" y="19" width="7" height="7" rx="1.5" fill="#8C723E" />
          <rect x="28.5" y="19" width="7" height="7" rx="1.5" fill="#6B5B73" />
          <rect x="38" y="19" width="7" height="7" rx="1.5" fill="#4B6584" />
          <rect x="19" y="28.5" width="7" height="7" rx="1.5" fill="#557A52" />
          <rect x="28.5" y="28.5" width="7" height="7" rx="1.5" fill="var(--emblem-ink)" />
          <rect x="38" y="28.5" width="7" height="7" rx="1.5" fill="#B35D3E" />
          <path d="M20 43H44" stroke="var(--emblem-ink)" strokeWidth={2} strokeLinecap="round" />
        </>
      );

    case "mac-os-10-8":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <polygon points="15,45 28,23 41,45" fill="#4B6584" />
          <polygon points="27,45 38,28 49,45" fill="#6B5B73" />
        </>
      );

    case "mac-os-10-9":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-android-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <path
            d="M17 37C21 26 30 22 38 25C43 27 45 31 41 34C37 37 34 33 36 30"
            stroke="#4F6D7A"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <path d="M18 42H46" stroke="#557A52" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "mac-os-10-10":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--emblem-paper)" stroke="#4B6584" strokeWidth={2} />
          <path d="M16 45L26 21C32 21 36 26 36 34V45H16Z" fill="#4B6584" />
          <circle cx="42" cy="21" r="3" fill="#B35D3E" />
        </>
      );

    case "mac-os-10-11":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--emblem-bezel)" />
          <polygon points="18,46 31,18 45,46" fill="#6B5B73" />
          <path d="M31 18L36 46" stroke="var(--emblem-on-solid)" strokeWidth={1.8} />
        </>
      );

    case "mac-os-10-12":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={2} />
          <polygon points="16,44 26,24 36,44" fill="#6B5B73" />
          <polygon points="28,44 38,21 48,44" fill="#4F6D7A" />
          <polygon points="35.5,26 38,21 40.5,26" fill="var(--emblem-paper)" />
        </>
      );

    case "mac-os-10-13":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <polygon points="15,44 29,21 43,44" fill="#4F6D7A" />
          <rect x="20" y="38" width="24" height="5" rx="1.5" fill="#8C723E" />
        </>
      );

    case "mac-os-10-14":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--emblem-paper)" stroke="#8C723E" strokeWidth={2} />
          <path d="M32 13H42C47 13 51 17 51 22V42C51 47 47 51 42 51H32V13Z" fill="var(--emblem-bezel)" />
          <path d="M13 42Q24 31 32 37T51 39V42C51 47 47 51 42 51H22C17 51 13 47 13 42Z" fill="#B35D3E" />
        </>
      );

    case "mac-os-10-15":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M16 37Q26 24 36 28T48 37Z" fill="#557A52" />
          <path d="M15 41H49" stroke="#4B6584" strokeWidth={2.5} strokeLinecap="round" />
        </>
      );

    case "mac-os-11":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={2} />
          <path d="M16 40C24 28 34 25 48 36V41C48 45 45 48 41 48H21C18 48 16 45 16 40Z" fill="#6B5B73" />
          <text
            x="32"
            y="27.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            11
          </text>
        </>
      );

    case "mac-os-12":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#6B5B73" />
          <path d="M21 39C26 29 36 26 44 31" stroke="var(--emblem-on-solid)" strokeWidth={2.5} strokeLinecap="round" />
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            12
          </text>
        </>
      );

    case "mac-os-13":
      return (
        <>
          <rect x="13" y="14" width="38" height="36" rx="8" fill="var(--emblem-paper)" stroke="#B35D3E" strokeWidth={2} />
          <rect x="18" y="21" width="6" height="10" rx="1.5" fill="#B35D3E" />
          <rect x="18" y="34" width="6" height="10" rx="1.5" fill="#8C723E" />
          <rect x="27" y="21" width="19" height="23" rx="2.5" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={1.8} />
        </>
      );

    case "mac-os-14":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <path d="M15 41Q28 30 49 38V42C49 46 46 49 42 49H22C18 49 15 46 15 41Z" fill="#557A52" />
          <rect x="19" y="18" width="12" height="10" rx="2" fill="var(--emblem-paper)" stroke="#8C723E" strokeWidth={1.6} />
          <rect x="34" y="18" width="11" height="10" rx="2" fill="#8C723E" />
        </>
      );

    case "mac-os-15":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--emblem-paper)" stroke="#557A52" strokeWidth={2} />
          <rect x="22" y="19" width="6" height="27" rx="1.5" fill="#B35D3E" />
          <rect x="36" y="22" width="6" height="24" rx="1.5" fill="#557A52" />
          <path d="M19 25L25 17L31 25M33 27L39 20L45 27" stroke="#557A52" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case "mac-os-26":
      return (
        <>
          <rect x="12" y="12" width="40" height="40" rx="13" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={2} />
          <rect x="17" y="17" width="30" height="30" rx="9" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={1.6} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            26
          </text>
        </>
      );

    case "mac-os-27":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <path d="M18 41H46" stroke="#B35D3E" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M24 22V44M40 22V44" stroke="#B35D3E" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M16 32Q24 40 32 32Q40 40 48 32" stroke="#B35D3E" strokeWidth={1.6} />
          <text
            x="32"
            y="29"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            27
          </text>
        </>
      );

    case "linux-0-01":
      return (
        <>
          <rect x="13" y="14" width="38" height="36" rx="5" fill="var(--emblem-bezel)" stroke="#8C723E" strokeWidth={2} />
          <path d="M20 26L26 31L20 36" stroke="#8C723E" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 36H39" stroke="var(--emblem-on-solid)" strokeWidth={2.4} strokeLinecap="round" />
        </>
      );

    case "distro-slackware":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-linux-soft)" stroke="var(--accent-linux)" strokeWidth={2} />
          <path d="M38 22H26C23.5 22 22 23.5 22 26C22 28.5 23.5 30 26 30H38C40.5 30 42 31.5 42 34C42 36.5 40.5 38 38 38H25" stroke="var(--accent-linux)" strokeWidth={3} strokeLinecap="round" />
          <path d="M20 44H44" stroke="#8C723E" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "distro-debian":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-paper)" stroke="#B35D3E" strokeWidth={2} />
          <path
            d="M34 33C34 30 31.5 28 29 28.5C25.8 29.2 24.5 33 25.5 36.5C27 41.5 33 43.5 38.5 41.5C44.5 39.2 47 31 44 24.5C40.8 17.5 31 15 24 19C17.5 22.8 15 32 19 40"
            stroke="#B35D3E"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </>
      );

    case "linux-1-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="6" fill="var(--emblem-stone)" stroke="var(--accent-linux)" strokeWidth={2} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            1.0
          </text>
        </>
      );

    case "distro-opensuse":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="11" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <path d="M20 35C22 25 32 21 43 26" stroke="#557A52" strokeWidth={3} strokeLinecap="round" />
          <circle cx="39" cy="27" r="3" fill="#557A52" />
          <path d="M20 40C25 44 37 44 43 38" stroke="#8C723E" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "linux-1-2":
      return (
        <>
          <rect x="14" y="14" width="16" height="16" rx="3" fill="#454C59" />
          <rect x="34" y="14" width="16" height="16" rx="3" fill="#4F6D7A" />
          <rect x="14" y="34" width="16" height="16" rx="3" fill="#8C723E" />
          <rect x="34" y="34" width="16" height="16" rx="3" fill="#557A52" />
        </>
      );

    case "linux-2-0":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <ellipse cx="32" cy="36" rx="9" ry="11" fill="var(--emblem-on-solid)" />
          <circle cx="28" cy="25" r="2" fill="var(--emblem-on-solid)" />
          <circle cx="36" cy="25" r="2" fill="var(--emblem-on-solid)" />
          <polygon points="28,29 36,29 32,33" fill="#8C723E" />
        </>
      );

    case "linux-2-2":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M20 26H44M20 38H44M26 20V44M38 20V44" stroke="#4F6D7A" strokeWidth={1.8} />
          <circle cx="32" cy="32" r="4.5" fill="#B35D3E" />
        </>
      );

    case "distro-gentoo":
      return (
        <>
          <polygon points="32,12 49,21 49,43 32,52 15,43 15,21" fill="var(--accent-macos-soft)" stroke="#6B5B73" strokeWidth={2} strokeLinejoin="round" />
          <circle cx="32" cy="32" r="7" fill="var(--emblem-paper)" stroke="#6B5B73" strokeWidth={2} />
          <circle cx="32" cy="32" r="2.5" fill="#6B5B73" />
        </>
      );

    case "linux-2-4":
      return (
        <>
          <rect x="13" y="16" width="38" height="32" rx="6" fill="var(--emblem-paper)" stroke="var(--accent-linux)" strokeWidth={2} />
          <path d="M21 32H43M35 25L43 32L35 39" stroke="var(--accent-linux)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23" cy="25" r="2.5" fill="#4B6584" />
        </>
      );

    case "distro-arch":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <path d="M32 18L44 45H36L32 36L28 45H20L32 18Z" fill="#4F6D7A" />
        </>
      );

    case "distro-rhel":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-event-soft)" stroke="#B35D3E" strokeWidth={2} />
          <ellipse cx="32" cy="37" rx="14" ry="5" fill="#B35D3E" />
          <path d="M23 36C23 26 27 21 32 21C37 21 41 26 41 36" fill="#B35D3E" />
          <path d="M23 33H41" stroke="var(--emblem-bezel)" strokeWidth={2.5} />
        </>
      );

    case "distro-nixos":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-ios-soft)" stroke="#4B6584" strokeWidth={2} />
          <path d="M32 18V46M20 25L44 39M44 25L20 39" stroke="#4B6584" strokeWidth={2.4} strokeLinecap="round" />
          <circle cx="32" cy="32" r="5" fill="var(--emblem-paper)" stroke="#4B6584" strokeWidth={2} />
        </>
      );

    case "distro-fedora":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="14" fill="#4B6584" />
          <path d="M34 41V25C34 21.5 36.5 19.5 39.5 19.5C41.8 19.5 43 21 43 23" stroke="var(--emblem-on-solid)" strokeWidth={3} strokeLinecap="round" />
          <path d="M25 32H39" stroke="var(--emblem-on-solid)" strokeWidth={3} strokeLinecap="round" />
          <circle cx="27.5" cy="38.5" r="5.5" stroke="var(--emblem-on-solid)" strokeWidth={3} />
        </>
      );

    case "linux-2-6":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="7" fill="var(--emblem-bezel)" />
          <circle cx="24" cy="23" r="3" fill="#B35D3E" />
          <circle cx="24" cy="41" r="3" fill="#557A52" />
          <circle cx="40" cy="32" r="3" fill="#8C723E" />
          <path d="M24 26V38M26.5 25L37.5 30.5" stroke="var(--emblem-on-solid)" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "distro-ubuntu":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#B35D3E" />
          <circle cx="32" cy="32" r="10.5" stroke="var(--emblem-on-solid)" strokeWidth={3.2} />
          <circle cx="32" cy="18.5" r="3" fill="var(--emblem-on-solid)" />
          <circle cx="20.5" cy="39" r="3" fill="var(--emblem-on-solid)" />
          <circle cx="43.5" cy="39" r="3" fill="var(--emblem-on-solid)" />
        </>
      );

    case "distro-alpine":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-windows-soft)" stroke="#4F6D7A" strokeWidth={2} />
          <polygon points="17,44 29,21 38,37 42,30 47,44" fill="#4F6D7A" />
        </>
      );

    case "distro-mint":
      return (
        <>
          <rect x="13" y="14" width="38" height="36" rx="10" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} />
          <path d="M23 39V27C23 24 25.5 22 28.5 22H36C39 22 41 24 41 27V39" stroke="#557A52" strokeWidth={2.8} strokeLinecap="round" />
          <path d="M32 29V39" stroke="#557A52" strokeWidth={2.8} strokeLinecap="round" />
        </>
      );

    case "distro-manjaro-endeavour":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="7" fill="#557A52" />
          <rect x="19" y="19" width="7" height="26" fill="var(--emblem-on-solid)" />
          <rect x="28.5" y="19" width="7" height="11" fill="var(--emblem-on-solid)" />
          <rect x="28.5" y="33" width="7" height="12" fill="var(--emblem-on-solid)" />
          <rect x="38" y="19" width="7" height="26" fill="var(--emblem-on-solid)" />
        </>
      );

    case "linux-3-0":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-linux-soft)" stroke="var(--accent-linux)" strokeWidth={2} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--accent-linux)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            3.0
          </text>
        </>
      );

    case "distro-kali":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-bezel)" stroke="#4B6584" strokeWidth={2} />
          <path d="M20 26C26 22 36 22 44 29C39 33 35 37 40 43" stroke="#4B6584" strokeWidth={2.8} strokeLinecap="round" />
          <path d="M22 36C27 32 32 34 32 42" stroke="var(--emblem-on-solid)" strokeWidth={2.2} strokeLinecap="round" />
        </>
      );

    case "distro-steamos":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#454C59" />
          <circle cx="38" cy="26" r="5" fill="var(--emblem-on-solid)" />
          <circle cx="38" cy="26" r="2.2" fill="#454C59" />
          <path d="M20 39L34 29" stroke="var(--emblem-on-solid)" strokeWidth={4} strokeLinecap="round" />
          <circle cx="20" cy="39" r="3" fill="var(--emblem-on-solid)" />
        </>
      );

    case "linux-4-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-paper)" stroke="#8C723E" strokeWidth={2} />
          <path d="M32 21V43M21 32H43" stroke="#557A52" strokeWidth={3.2} strokeLinecap="round" />
          <circle cx="44" cy="20" r="3" fill="#B35D3E" />
        </>
      );

    case "distro-popos":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="#4F6D7A" />
          <circle cx="32" cy="32" r="11" stroke="var(--emblem-on-solid)" strokeWidth={2} />
          <circle cx="43" cy="22" r="3.2" fill="#8C723E" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            P!
          </text>
        </>
      );

    case "linux-5-0":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--accent-spec-soft)" stroke="#8C723E" strokeWidth={2} />
          <path d="M19 36C23 26 28 24 32 32C36 40 41 38 45 28" stroke="#8C723E" strokeWidth={2.5} strokeLinecap="round" />
        </>
      );

    case "linux-5-10":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-stone)" stroke="var(--emblem-mid)" strokeWidth={2} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            5.x
          </text>
        </>
      );

    case "distro-rocky-alma":
      return (
        <>
          <polygon points="32,12 50,22 50,42 32,52 14,42 14,22" fill="var(--accent-android-soft)" stroke="#557A52" strokeWidth={2} strokeLinejoin="round" />
          <polygon points="19,40 31,22 39,35 45,27 48,40" fill="#557A52" />
        </>
      );

    case "linux-6-1":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" stroke="#B35D3E" strokeWidth={2.2} />
          <circle cx="32" cy="32" r="12" stroke="#B35D3E" strokeWidth={2} strokeDasharray="4 3" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            6.1
          </text>
        </>
      );

    case "linux-6-6":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="var(--accent-linux-soft)" stroke="var(--accent-linux)" strokeWidth={2} />
          <path d="M20 25H36M20 32H44M20 39H31" stroke="var(--accent-linux)" strokeWidth={3} strokeLinecap="round" />
          <circle cx="41" cy="25" r="2.5" fill="#B35D3E" />
        </>
      );

    case "linux-6-12":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-paper)" stroke="var(--accent-linux)" strokeWidth={2} />
          <path d="M32 21V32L40 36" stroke="#B35D3E" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="32"
            y="45"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            RT
          </text>
        </>
      );

    case "linux-6-18":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="9" fill="#454C59" />
          <rect x="19" y="21" width="26" height="6" rx="2" fill="var(--emblem-on-solid)" />
          <rect x="19" y="30" width="26" height="6" rx="2" fill="#8C723E" />
          <rect x="19" y="39" width="26" height="6" rx="2" fill="var(--emblem-on-solid)" />
        </>
      );

    case "linux-7-0":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--accent-linux-soft)" stroke="var(--accent-linux)" strokeWidth={2.2} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--accent-linux)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            7.0
          </text>
        </>
      );

    case "linux-7-1":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-paper)" stroke="#4F6D7A" strokeWidth={2} />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fill="var(--emblem-ink)"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            7.1
          </text>
        </>
      );

    case "linux-7-2":
      return (
        <>
          <rect x="13" y="13" width="38" height="38" rx="8" fill="var(--emblem-bezel)" stroke="#8C723E" strokeWidth={2} />
          <rect x="19" y="20" width="11" height="11" rx="2" fill="#8C723E" />
          <rect x="34" y="20" width="11" height="11" rx="2" fill="#4F6D7A" />
          <text
            x="32"
            y="44.5"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            7.2
          </text>
        </>
      );

    case "linux-7-3":
      return (
        <>
          <circle cx="32" cy="32" r="19" fill="var(--emblem-bezel)" />
          <circle cx="32" cy="32" r="14" stroke="#557A52" strokeWidth={2.5} />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-on-solid)"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            7.3
          </text>
        </>
      );

    default:
      return (
        <>
          <rect x="14" y="14" width="36" height="36" rx="10" fill="var(--emblem-stone)" stroke="var(--emblem-mid)" strokeWidth={2} />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="var(--emblem-ink)"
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
