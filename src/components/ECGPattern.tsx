// Componente SVG para patrón de ECG
export function ECGPattern() {
  return (
    <svg 
      className="absolute inset-0 w-full h-full opacity-5" 
      preserveAspectRatio="none"
      viewBox="0 0 1200 100"
    >
      <path
        d="M0 50 L100 50 L105 50 L110 30 L115 70 L120 50 L125 50 L130 45 L135 55 L140 50 L200 50 L205 50 L210 30 L215 70 L220 50 L225 50 L230 45 L235 55 L240 50 L300 50 L305 50 L310 30 L315 70 L320 50 L325 50 L330 45 L335 55 L340 50 L400 50 L405 50 L410 30 L415 70 L420 50 L425 50 L430 45 L435 55 L440 50 L500 50 L505 50 L510 30 L515 70 L520 50 L525 50 L530 45 L535 55 L540 50 L600 50 L605 50 L610 30 L615 70 L620 50 L625 50 L630 45 L635 55 L640 50 L700 50 L705 50 L710 30 L715 70 L720 50 L725 50 L730 45 L735 55 L740 50 L800 50 L805 50 L810 30 L815 70 L820 50 L825 50 L830 45 L835 55 L840 50 L900 50 L905 50 L910 30 L915 70 L920 50 L925 50 L930 45 L935 55 L940 50 L1000 50 L1005 50 L1010 30 L1015 70 L1020 50 L1025 50 L1030 45 L1035 55 L1040 50 L1100 50 L1105 50 L1110 30 L1115 70 L1120 50 L1125 50 L1130 45 L1135 55 L1140 50 L1200 50"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        className="text-blue-600"
      />
    </svg>
  );
}

// Patrón de ECG animado
export function AnimatedECGLine() {
  return (
    <svg className="w-full h-16" viewBox="0 0 600 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path
        d="M0 50 L50 50 L55 50 L58 35 L61 65 L64 50 L67 50 L70 47 L73 53 L76 50 L130 50 L135 50 L138 35 L141 65 L144 50 L147 50 L150 47 L153 53 L156 50 L210 50 L215 50 L218 35 L221 65 L224 50 L227 50 L230 47 L233 53 L236 50 L290 50 L295 50 L298 35 L301 65 L304 50 L307 50 L310 47 L313 53 L316 50 L370 50 L375 50 L378 35 L381 65 L384 50 L387 50 L390 47 L393 53 L396 50 L450 50 L455 50 L458 35 L461 65 L464 50 L467 50 L470 47 L473 53 L476 50 L530 50 L535 50 L538 35 L541 65 L544 50 L547 50 L550 47 L553 53 L556 50 L600 50"
        stroke="url(#ecgGradient)"
        strokeWidth="2"
        fill="none"
      >
        <animate
          attributeName="stroke-dasharray"
          from="0,1000"
          to="1000,0"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}

// Icono de corazón latiendo
export function HeartbeatIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill="currentColor"
        className="text-red-500"
      >
        <animate
          attributeName="opacity"
          values="1;0.5;1"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M3 12h3l2-4 2 8 2-4h3"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
