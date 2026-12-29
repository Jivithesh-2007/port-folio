/** Lightweight project-specific SVG visual signatures shown subtly on project cards. */
export function ProjectSignature({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 38"
      className="pointer-events-none h-7 w-20 shrink-0 opacity-25 transition-opacity duration-300 group-hover:opacity-65"
    >
      {id === "proofai-caselens" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="6" y="6" width="38" height="26" rx="3" />
          <line x1="6" y1="14" x2="44" y2="14" />
          <line x1="6" y1="22" x2="44" y2="22" />
          <path d="M48 18 L68 18" stroke="var(--signal)" strokeDasharray="2 2" />
          <circle cx="82" cy="18" r="9" stroke="var(--signal)" />
          <polyline points="78,18 81,21 87,15" stroke="var(--signal)" strokeWidth="1.5" />
        </g>
      ) : id === "screenshotiq" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="14" y="5" width="82" height="28" rx="4" />
          <rect x="22" y="11" width="34" height="5" rx="1.5" fill="currentColor" opacity="0.35" />
          <rect x="22" y="20" width="52" height="5" rx="1.5" fill="var(--signal)" opacity="0.45" />
          <line x1="10" y1="18" x2="100" y2="18" stroke="var(--signal)" strokeWidth="1.4" />
        </g>
      ) : id === "nivibot" ? (
        <g stroke="currentColor" strokeWidth="1.1" fill="none">
          <circle cx="55" cy="19" r="14" strokeDasharray="3 3" />
          <circle cx="55" cy="19" r="8" stroke="var(--signal)" opacity="0.7" />
          <circle cx="55" cy="19" r="2.2" fill="var(--signal)" stroke="none" />
          <circle cx="44" cy="13" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="67" cy="24" r="1.4" fill="var(--signal)" stroke="none" />
        </g>
      ) : id === "signspeak" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <polyline points="38,31 44,18 40,8" />
          <polyline points="48,31 52,14 52,5" stroke="var(--signal)" />
          <polyline points="56,31 62,15 65,7" />
          <polyline points="62,31 71,20 76,14" />
          <circle cx="52" cy="5" r="2" fill="var(--signal)" stroke="none" />
          <circle cx="40" cy="8" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="65" cy="7" r="1.8" fill="currentColor" stroke="none" />
        </g>
      ) : id === "robot-navigation" ? (
        <g stroke="currentColor" strokeWidth="1.1" fill="none">
          <rect x="14" y="5" width="82" height="28" rx="3" opacity="0.5" />
          <rect x="40" y="10" width="8" height="14" fill="currentColor" opacity="0.35" />
          <rect x="64" y="14" width="8" height="14" fill="currentColor" opacity="0.35" />
          <polyline
            points="22,26 36,26 36,9 56,9 56,26 88,26"
            stroke="var(--signal)"
            strokeWidth="1.6"
          />
          <circle cx="22" cy="26" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="88" cy="26" r="2.2" fill="var(--signal)" stroke="none" />
        </g>
      ) : id === "lectureiq" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="12" y="6" width="28" height="26" rx="3" />
          <line x1="17" y1="13" x2="35" y2="13" />
          <line x1="17" y1="19" x2="32" y2="19" />
          <path d="M44 19 L56 19" stroke="var(--signal)" />
          <rect x="60" y="6" width="38" height="11" rx="2.5" stroke="var(--signal)" />
          <rect x="60" y="21" width="38" height="11" rx="2.5" />
        </g>
      ) : id === "netroute" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <line x1="20" y1="19" x2="48" y2="9" />
          <line x1="20" y1="19" x2="48" y2="29" stroke="var(--signal)" strokeWidth="1.5" />
          <line x1="48" y1="9" x2="86" y2="19" strokeDasharray="2 2" opacity="0.4" />
          <line x1="48" y1="29" x2="86" y2="19" stroke="var(--signal)" strokeWidth="1.5" />
          <circle cx="20" cy="19" r="3.5" fill="currentColor" />
          <circle cx="48" cy="9" r="3.5" fill="currentColor" opacity="0.4" />
          <circle cx="48" cy="29" r="3.5" fill="var(--signal)" stroke="var(--signal)" />
          <circle cx="86" cy="19" r="3.5" fill="var(--signal)" stroke="var(--signal)" />
        </g>
      ) : id === "nexcart" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="10" y="11" width="22" height="16" rx="3" />
          <rect x="44" y="11" width="22" height="16" rx="3" stroke="var(--signal)" />
          <rect x="78" y="11" width="22" height="16" rx="3" />
          <line x1="32" y1="19" x2="44" y2="19" stroke="var(--signal)" />
          <line x1="66" y1="19" x2="78" y2="19" stroke="var(--signal)" />
        </g>
      ) : id === "gv-code" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="12" y="5" width="86" height="28" rx="3" />
          <line x1="30" y1="5" x2="30" y2="33" opacity="0.5" />
          <line x1="37" y1="12" x2="66" y2="12" stroke="var(--signal)" />
          <line x1="37" y1="19" x2="82" y2="19" />
          <line x1="37" y1="26" x2="54" y2="26" opacity="0.6" />
        </g>
      ) : id === "linkedlens" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="14" y="6" width="54" height="26" rx="3" />
          <line x1="21" y1="14" x2="52" y2="14" />
          <line x1="21" y1="21" x2="46" y2="21" stroke="var(--signal)" />
          <circle cx="80" cy="17" r="8" stroke="var(--signal)" />
          <line x1="86" y1="23" x2="94" y2="31" stroke="var(--signal)" strokeWidth="1.6" />
        </g>
      ) : (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <polygon points="55,5 70,19 55,33 40,19" stroke="var(--signal)" />
          <line x1="16" y1="19" x2="22" y2="19" />
          <line x1="25" y1="13" x2="25" y2="25" stroke="var(--signal)" />
          <line x1="85" y1="13" x2="85" y2="25" stroke="var(--signal)" />
          <line x1="88" y1="19" x2="94" y2="19" />
        </g>
      )}
    </svg>
  );
}
