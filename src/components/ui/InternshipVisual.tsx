import type { InternshipDomainVisualId } from "@/data/site";

interface InternshipVisualProps {
  id: InternshipDomainVisualId;
  className?: string;
}

/**
 * Bespoke dark-mode SVG micro-visuals depicting each internship track.
 */
export default function InternshipVisual({
  id,
  className = "h-28 w-full",
}: InternshipVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0C0C0C] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div className="relative z-10 h-full w-full p-2">
        {renderTrackGraphic(id)}
      </div>
    </div>
  );
}

function renderTrackGraphic(id: InternshipDomainVisualId) {
  switch (id) {
    case "full-stack":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* UI Client Node */}
          <rect x="14" y="20" width="68" height="56" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <rect x="22" y="30" width="32" height="6" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="22" y="42" width="52" height="10" rx="3" fill="#222222" stroke="rgba(255,255,255,0.1)" />
          <rect x="22" y="58" width="36" height="8" rx="4" fill="#DAFF01" />

          {/* API Bridge */}
          <path d="M82 48h26" stroke="#DAFF01" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="95" cy="48" r="3" fill="#DAFF01" />
          <rect x="108" y="26" width="64" height="44" rx="8" fill="#181818" stroke="rgba(218,255,1,0.5)" />
          <text x="140" y="45" textAnchor="middle" fill="#DAFF01" fontSize="9" fontFamily="monospace" fontWeight="600">
            API
          </text>
          <rect x="122" y="53" width="36" height="4" rx="2" fill="rgba(255,255,255,0.3)" />

          {/* Database Node */}
          <path d="M172 48h26" stroke="#DAFF01" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="185" cy="48" r="3" fill="#DAFF01" />
          <rect x="198" y="20" width="68" height="56" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <ellipse cx="232" cy="34" rx="20" ry="6" fill="#202020" stroke="#C4C4C4" strokeWidth="1.2" />
          <path d="M212 34v26c0 3.3 9 6 20 6s20-2.7 20-6V34" stroke="#C4C4C4" strokeWidth="1.2" />
          <path d="M212 47c0 3.3 9 6 20 6s20-2.7 20-6" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
        </svg>
      );

    case "frontend":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Desktop Frame */}
          <rect x="26" y="12" width="168" height="74" rx="8" fill="#151515" stroke="rgba(255,255,255,0.2)" />
          <line x1="26" y1="26" x2="194" y2="26" stroke="rgba(255,255,255,0.1)" />
          <circle cx="36" cy="19" r="2" fill="#FF5F56" />
          <circle cx="43" cy="19" r="2" fill="#FFBD2E" />
          <circle cx="50" cy="19" r="2" fill="#27C93F" />
          <rect x="64" y="16" width="84" height="6" rx="3" fill="rgba(255,255,255,0.1)" />

          {/* Layout Blocks */}
          <rect x="36" y="34" width="44" height="42" rx="5" fill="#1E1E1E" stroke="rgba(255,255,255,0.08)" />
          <rect x="88" y="34" width="96" height="18" rx="4" fill="#DAFF01" fillOpacity="0.16" stroke="#DAFF01" strokeWidth="1.2" />
          <rect x="94" y="40" width="48" height="5" rx="2.5" fill="#DAFF01" />
          <rect x="88" y="58" width="45" height="18" rx="4" fill="#222222" />
          <rect x="139" y="58" width="45" height="18" rx="4" fill="#222222" />

          {/* Mobile Responsive Frame */}
          <rect x="208" y="20" width="46" height="66" rx="8" fill="#191919" stroke="rgba(218,255,1,0.55)" strokeWidth="1.2" />
          <rect x="215" y="29" width="32" height="14" rx="3" fill="#DAFF01" />
          <rect x="215" y="48" width="32" height="12" rx="3" fill="#262626" />
          <rect x="215" y="64" width="32" height="12" rx="3" fill="#262626" />
        </svg>
      );

    case "ui-ux":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Wireframe Artboard */}
          <rect x="20" y="14" width="142" height="68" rx="8" fill="#151515" stroke="rgba(255,255,255,0.18)" />
          <path d="M36 62 C62 24, 96 72, 134 30" stroke="#DAFF01" strokeWidth="2" strokeLinecap="round" />
          <line x1="62" y1="24" x2="96" y2="72" stroke="rgba(255,255,255,0.28)" strokeDasharray="2 2" />
          <circle cx="36" cy="62" r="3.5" fill="#DAFF01" />
          <circle cx="134" cy="30" r="3.5" fill="#DAFF01" />
          <rect x="59" y="21" width="6" height="6" rx="1" fill="#0C0C0C" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="93" y="69" width="6" height="6" rx="1" fill="#0C0C0C" stroke="#FFFFFF" strokeWidth="1.2" />

          {/* Design Tokens / Swatch Panel */}
          <rect x="176" y="14" width="84" height="68" rx="8" fill="#161616" stroke="rgba(255,255,255,0.16)" />
          <circle cx="194" cy="32" r="7" fill="#DAFF01" />
          <circle cx="216" cy="32" r="7" fill="#FFFFFF" />
          <circle cx="238" cy="32" r="7" fill="#444444" stroke="rgba(255,255,255,0.25)" />
          <rect x="188" y="48" width="60" height="8" rx="4" fill="#242424" />
          <rect x="188" y="62" width="42" height="8" rx="4" fill="#DAFF01" fillOpacity="0.85" />
        </svg>
      );

    case "ai-ml":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Connections */}
          <g stroke="rgba(255,255,255,0.16)" strokeWidth="1.2">
            <line x1="44" y1="26" x2="108" y2="20" />
            <line x1="44" y1="26" x2="108" y2="48" />
            <line x1="44" y1="48" x2="108" y2="48" />
            <line x1="44" y1="48" x2="108" y2="76" />
            <line x1="44" y1="70" x2="108" y2="48" />
            <line x1="44" y1="70" x2="108" y2="76" />
            <line x1="108" y1="20" x2="168" y2="36" />
            <line x1="108" y1="76" x2="168" y2="62" />
          </g>
          {/* Active Highlight Path */}
          <path d="M44 48 L108 48 L168 36" stroke="#DAFF01" strokeWidth="2" />

          {/* Input Layer */}
          <circle cx="44" cy="26" r="6" fill="#181818" stroke="#C4C4C4" strokeWidth="1.4" />
          <circle cx="44" cy="48" r="6" fill="#181818" stroke="#DAFF01" strokeWidth="1.6" />
          <circle cx="44" cy="70" r="6" fill="#181818" stroke="#C4C4C4" strokeWidth="1.4" />

          {/* Hidden Layer */}
          <circle cx="108" cy="20" r="6" fill="#181818" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />
          <circle cx="108" cy="48" r="7" fill="#DAFF01" fillOpacity="0.2" stroke="#DAFF01" strokeWidth="1.8" />
          <circle cx="108" cy="76" r="6" fill="#181818" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />

          {/* Output Layer */}
          <circle cx="168" cy="36" r="6.5" fill="#DAFF01" />
          <circle cx="168" cy="62" r="6" fill="#181818" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />

          {/* Metric Curve Panel */}
          <rect x="192" y="18" width="72" height="60" rx="8" fill="#161616" stroke="rgba(255,255,255,0.16)" />
          <path d="M202 64 C214 60, 224 44, 254 30" stroke="#DAFF01" strokeWidth="2" strokeLinecap="round" />
          <circle cx="254" cy="30" r="3" fill="#DAFF01" />
          <rect x="202" y="26" width="26" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
        </svg>
      );

    case "genai-llm":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Prompt Input Pill */}
          <rect x="14" y="28" width="66" height="40" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <rect x="22" y="39" width="38" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="22" y="49" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.32)" />

          {/* Vector / LLM Spark Node */}
          <path d="M80 48h24" stroke="#DAFF01" strokeWidth="1.75" />
          <rect x="104" y="22" width="52" height="52" rx="12" fill="#181818" stroke="#DAFF01" strokeWidth="1.5" />
          <path
            d="M130 33 L133.5 44.5 L145 48 L133.5 51.5 L130 63 L126.5 51.5 L115 48 L126.5 44.5 Z"
            fill="#DAFF01"
          />

          {/* Grounded Output Card */}
          <path d="M156 48h22" stroke="#DAFF01" strokeWidth="1.75" />
          <rect x="178" y="18" width="88" height="60" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <rect x="188" y="28" width="44" height="5" rx="2.5" fill="#DAFF01" />
          <rect x="188" y="40" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.6)" />
          <rect x="188" y="50" width="58" height="5" rx="2.5" fill="rgba(255,255,255,0.38)" />
          <rect x="188" y="60" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.24)" />
        </svg>
      );

    case "automation":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Trigger Node */}
          <rect x="16" y="24" width="64" height="48" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <circle cx="30" cy="38" r="4" fill="#DAFF01" />
          <rect x="26" y="48" width="44" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.8" />
          <rect x="26" y="58" width="32" height="4" rx="2" fill="rgba(255,255,255,0.3)" />

          {/* Connector 1 */}
          <path d="M80 48h28" stroke="#DAFF01" strokeWidth="1.75" />
          <path d="M103 43l5 5-5 5" stroke="#DAFF01" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Process Node */}
          <rect x="110" y="20" width="60" height="56" rx="10" fill="#1A1A1A" stroke="rgba(218,255,1,0.55)" />
          <circle cx="140" cy="42" r="8" stroke="#DAFF01" strokeWidth="1.6" />
          <circle cx="140" cy="42" r="2.5" fill="#DAFF01" />
          <rect x="122" y="58" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />

          {/* Branch Connectors */}
          <path d="M170 40h20l10-12h12" stroke="#DAFF01" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M170 56h20l10 12h12" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Output Targets */}
          <rect x="212" y="16" width="52" height="24" rx="6" fill="#161616" stroke="#DAFF01" strokeWidth="1.2" />
          <rect x="220" y="25" width="32" height="5" rx="2.5" fill="#DAFF01" />
          <rect x="212" y="56" width="52" height="24" rx="6" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <rect x="220" y="65" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
        </svg>
      );

    case "backend":
      return (
        <svg viewBox="0 0 280 96" fill="none" className="h-full w-full">
          {/* Endpoint Stack */}
          <rect x="16" y="16" width="166" height="28" rx="7" fill="#161616" stroke="rgba(255,255,255,0.18)" />
          <rect x="24" y="23" width="34" height="14" rx="4" fill="#DAFF01" />
          <text x="41" y="33" textAnchor="middle" fill="#0C0C0C" fontSize="8" fontFamily="monospace" fontWeight="700">
            POST
          </text>
          <rect x="66" y="27" width="70" height="6" rx="3" fill="rgba(255,255,255,0.6)" />
          <text x="158" y="33" textAnchor="middle" fill="#DAFF01" fontSize="8" fontFamily="monospace" fontWeight="600">
            200
          </text>

          <rect x="16" y="52" width="166" height="28" rx="7" fill="#161616" stroke="rgba(255,255,255,0.14)" />
          <rect x="24" y="59" width="34" height="14" rx="4" fill="#242424" />
          <text x="41" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">
            GET
          </text>
          <rect x="66" y="63" width="84" height="6" rx="3" fill="rgba(255,255,255,0.35)" />

          {/* Security / Auth Shield Node */}
          <rect x="196" y="16" width="68" height="64" rx="10" fill="#181818" stroke="rgba(218,255,1,0.45)" />
          <path
            d="M230 30 L246 36 V48 C246 57 238.5 63.5 230 66 C221.5 63.5 214 57 214 48 V36 L230 30 Z"
            fill="#DAFF01"
            fillOpacity="0.14"
            stroke="#DAFF01"
            strokeWidth="1.5"
          />
          <path d="M224.5 48.5 L228.5 52.5 L236 44.5" stroke="#DAFF01" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
