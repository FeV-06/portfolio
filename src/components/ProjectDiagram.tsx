import type { Project } from "@/lib/data";

/**
 * Hand-composed SVG architecture diagrams — one per project.
 * Monochrome hairlines + accent strokes; small caps labels; no images.
 * Each reads as a technical blueprint of the system the case study claims.
 */
export function ProjectDiagram({ project }: { project: Project }) {
  const { r, g, b } = project.accent;
  const accent = `rgb(${r}, ${g}, ${b})`;
  const accentFaint = `rgba(${r}, ${g}, ${b}, 0.35)`;
  const line = "rgba(255,255,255,0.16)";
  const lineFaint = "rgba(255,255,255,0.08)";
  const text = "rgba(240,240,240,0.55)";
  const textBright = "rgba(240,240,240,0.85)";
  const mono = "var(--font-mono), monospace";

  if (project.slug === "blechat") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="BLEchat mesh relay architecture">
        <defs>
          <marker id="arrow-b" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {[
          { x: 40, id: "A" },
          { x: 260, id: "B" },
          { x: 480, id: "C" },
        ].map((n) => (
          <g key={n.id}>
            <rect x={n.x} y={60} width="120" height="64" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={n.x + 14} y={86} fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">{n.id}</text>
            <text x={n.x + 14} y={104} fontSize="9" fill={text} fontFamily={mono}>device</text>
          </g>
        ))}

        <path d="M160 92 C 210 130, 230 130, 268 104" fill="none" stroke={accentFaint} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#arrow-b)" />
        <path d="M382 102 C 430 130, 450 130, 490 92" fill="none" stroke={accentFaint} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#arrow-b)" />

        <text x="196" y="150" fontSize="9" fill={text} fontFamily={mono}>AES-256 link</text>
        <text x="424" y="150" fontSize="9" fill={text} fontFamily={mono}>relay hop</text>

        <rect x="16" y="10" width="608" height="180" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="200" fontSize="9" fill={text} fontFamily={mono}>no servers · no wi-fi · no cell — radio links only</text>

        <path d="M100 220 C 200 262, 440 262, 540 220" fill="none" stroke={accentFaint} strokeWidth="1" strokeDasharray="2 4" />
        <text x="215" y="268" fontSize="9" fill={text} fontFamily={mono}>multi-hop relay extends range beyond one radio link</text>
      </svg>
    );
  }

  if (project.slug === "theblackbox") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="TheBlackBox local-first widget platform architecture">
        <defs>
          <marker id="arrow-t" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {["w. clock", "w. tasks", "w. json api", "w. user"].map((label, i) => (
          <g key={label}>
            <rect x={40 + i * 120} y={28} width="100" height="40" rx="6" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={50 + i * 120} y={52} fontSize="9" fill={textBright} fontFamily={mono}>{label}</text>
          </g>
        ))}
        <text x="512" y="52" fontSize="10" fill={text} fontFamily={mono}>+ n</text>

        {[90, 210, 330, 450].map((cx) => (
          <path key={cx} d={`M${cx} 68 L${cx} 110`} fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-t)" />
        ))}
        <text x="30" y="95" fontSize="9" fill={text} fontFamily={mono}>mount / unmount</text>

        <rect x="40" y="110" width="410" height="70" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="58" y="138" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">local-first core</text>
        <text x="58" y="156" fontSize="9" fill={text} fontFamily={mono}>state · config · import / export — yours, portable</text>
        <rect x="340" y="126" width="96" height="26" rx="13" fill="none" stroke={accentFaint} />
        <text x="352" y="143" fontSize="9" fill={accent} fontFamily={mono}>widget sdk</text>

        <path d="M450 145 L528 145" fill="none" stroke={accentFaint} strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#arrow-t)" />
        <rect x="530" y="120" width="80" height="50" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="542" y="141" fontSize="9" fill={textBright} fontFamily={mono}>supabase</text>
        <text x="542" y="157" fontSize="8" fill={text} fontFamily={mono}>auth · sync</text>
        <text x="438" y="112" fontSize="8" fill={text} fontFamily={mono}>if online</text>

        <rect x="16" y="200" width="608" height="60" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="224" fontSize="9" fill={text} fontFamily={mono}>import / export: widgets ship as portable configs — nothing trapped in a database</text>
        <text x="30" y="242" fontSize="9" fill={text} fontFamily={mono}>sdk: developers publish custom widgets via npm</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Smart Attendance layered verification architecture">
      <defs>
        <marker id="arrow-s" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
        </marker>
      </defs>

      <rect x="48" y="30" width="120" height="64" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="62" y="56" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">student</text>
      <text x="62" y="74" fontSize="9" fill={text} fontFamily={mono}>claims presence</text>

      <path d="M110 170 C 60 220, 60 250, 110 258 C 160 250, 160 220, 110 170 z" fill="none" stroke={accentFaint} strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="110" cy="214" r="4" fill={accent} />
      <text x="140" y="218" fontSize="9" fill={text} fontFamily={mono}>geo-fence — must be inside</text>

      <rect x="260" y="150" width="70" height="70" rx="6" fill="none" stroke={line} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={270 + i * 17} y={160 + (i % 2) * 17} width="12" height="12" fill={accentFaint} rx="1" />
      ))}
      <text x="248" y="242" fontSize="9" fill={text} fontFamily={mono}>rotates / 10s</text>

      <rect x="380" y="150" width="120" height="70" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="394" y="176" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">OTP</text>
      <text x="394" y="194" fontSize="9" fill={text} fontFamily={mono}>time-limited,</text>
      <text x="394" y="208" fontSize="9" fill={text} fontFamily={mono}>email-verified</text>

      <path d="M168 62 C 300 62, 320 100, 480 132" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />
      <path d="M295 124 C 380 124, 420 132, 480 142" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />
      <path d="M440 120 C 460 128, 470 134, 480 140" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />

      <rect x="480" y="130" width="130" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="494" y="154" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">verdict</text>
      <text x="494" y="172" fontSize="9" fill={text} fontFamily={mono}>all layers independent</text>
    </svg>
  );
}
