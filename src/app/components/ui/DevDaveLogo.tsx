import { useId } from "react";

interface DevDaveMarkProps {
  className?: string;
  monochrome?: boolean;
}

/**
 * Razor-sharp vector recreation of the forward-leaning geometric DevDave "D" mark.
 */
export function DevDaveMark({ className = "h-8 w-8", monochrome = false }: DevDaveMarkProps) {
  const uid = useId().replace(/:/g, "");
  const outerGradId = `dd-outer-${uid}`;
  const stemGradId = `dd-stem-${uid}`;
  const footGradId = `dd-foot-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {!monochrome && (
        <defs>
          <linearGradient id={outerGradId} x1="10" y1="8" x2="58" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6BF2BF" />
            <stop offset="48%" stopColor="#19C488" />
            <stop offset="100%" stopColor="#087F5B" />
          </linearGradient>
          <linearGradient id={stemGradId} x1="6" y1="56" x2="32" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087F5B" />
            <stop offset="100%" stopColor="#2CD69A" />
          </linearGradient>
          <linearGradient id={footGradId} x1="20" y1="56" x2="46" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#54E6B0" />
            <stop offset="100%" stopColor="#087F5B" />
          </linearGradient>
        </defs>
      )}

      {/* Main Forward-Leaning Outer "D" Sweep */}
      <path
        d="M11 8H35.5C49.6 8 58 17.4 58 31.5C58 45.8 49.4 56 34.5 56H22L28.5 44.5H34.5C41.8 44.5 46.2 39.4 46.2 31.8C46.2 24.3 41.8 19.5 34.5 19.5H17.5L11 8Z"
        fill={monochrome ? "currentColor" : `url(#${outerGradId})`}
      />

      {/* Inner Forward-Slanted Diagonal Stem */}
      <path
        d="M6 56L21.8 27H34.2L18.4 56H6Z"
        fill={monochrome ? "currentColor" : `url(#${stemGradId})`}
      />

      {/* Lower Chamfered Highlight Accent */}
      {!monochrome && (
        <path
          d="M22 56L28.5 44.5H38.5L32 56H22Z"
          fill={`url(#${footGradId})`}
          opacity="0.92"
        />
      )}
    </svg>
  );
}

interface DevDaveLogoProps {
  theme?: "light" | "dark";
  showSolutions?: boolean;
  className?: string;
}

export default function DevDaveLogo({
  theme = "dark",
  showSolutions = false,
  className = "",
}: DevDaveLogoProps) {
  const isLight = theme === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <DevDaveMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[16px] font-extrabold tracking-[0.12em] uppercase transition-colors ${
            isLight ? "text-dd-black" : "text-dd-light"
          }`}
        >
          Dev<span className={isLight ? "text-dd-emerald" : "text-dd-mint"}>Dave</span>
        </span>
        {showSolutions && (
          <span
            className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.26em] ${
              isLight ? "text-dd-muted-light" : "text-dd-muted"
            }`}
          >
            Solutions
          </span>
        )}
      </span>
    </span>
  );
}
