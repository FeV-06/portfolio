import { memo } from "react";
import type { Project } from "@/lib/data";

/**
 * Hand-composed SVG architecture diagrams — one per project.
 * Monochrome hairlines + accent strokes; small caps labels; no images.
 * Each reads as a technical blueprint of the system the case study claims.
 */
export const ProjectDiagram = memo(function ProjectDiagram({ project }: { project: Project }) {
  const { r, g, b } = project.accent;
  const accent = `rgb(${r}, ${g}, ${b})`;
  const accentFaint = `rgba(${r}, ${g}, ${b}, 0.35)`;
  const line = "rgba(255,255,255,0.16)";
  const lineFaint = "rgba(255,255,255,0.08)";
  const text = "rgba(240,240,240,0.55)";
  const textBright = "rgba(240,240,240,0.85)";
  const mono = "var(--font-mono), monospace";

  if (project.slug === "blinky") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Blinky agentic tool loop architecture">
        <defs>
          <marker id="arrow-k" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* LLM core */}
        <rect x="240" y="20" width="160" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="256" y="42" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">LLM</text>
        <text x="256" y="60" fontSize="9" fill={text} fontFamily={mono}>tool-calling model</text>

        {/* Tool loop arrows: LLM <-> tools */}
        <path d="M248 74 C 200 110, 190 130, 176 158" fill="none" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-k)" />
        <path d="M392 74 C 440 110, 450 130, 464 158" fill="none" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-k)" />

        {/* Loop guards */}
        <rect x="120" y="160" width="130" height="34" rx="17" fill="none" stroke={accentFaint} />
        <text x="132" y="181" fontSize="9" fill={accent} fontFamily={mono}>step / time budget</text>
        <rect x="390" y="160" width="130" height="34" rx="17" fill="none" stroke={accentFaint} />
        <text x="402" y="181" fontSize="9" fill={accent} fontFamily={mono}>circuit breaker</text>

        {/* Tools row */}
        {[
          { x: 40, label: "mcp tools" },
          { x: 190, label: "computer-use" },
          { x: 340, label: "os shell" },
          { x: 490, label: "allowlist…" },
        ].map((t) => (
          <g key={t.label}>
            <rect x={t.x} y="220" width="120" height="42" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={t.x + 12} y="242" fontSize="9" fill={textBright} fontFamily={mono}>{t.label}</text>
            <text x={t.x + 12} y="254" fontSize="8" fill={text} fontFamily={mono}>schema-normalized</text>
          </g>
        ))}
        <path d="M100 220 L100 194" stroke={lineFaint} strokeWidth="1" />
        <path d="M250 220 L250 194" stroke={lineFaint} strokeWidth="1" />
        <path d="M400 220 L400 194" stroke={lineFaint} strokeWidth="1" />
        <path d="M550 220 L550 194" stroke={lineFaint} strokeWidth="1" />

        {/* Port callouts */}
        <text x="16" y="272" fontSize="9" fill={text} fontFamily={mono}>windows · x11 · wayland — one loop, three surfaces</text>
        <text x="470" y="272" fontSize="9" fill={text} fontFamily={mono}>json-mode fallback</text>
      </svg>
    );
  }

  if (project.slug === "voicenotes") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="VoiceNotes local-first architecture">
        <defs>
          <marker id="arrow-v" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* Clients */}
        {["expo app", "web dashboard"].map((label, i) => (
          <g key={label}>
            <rect x={40 + i * 150} y="24" width="120" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={52 + i * 150} y="50" fontSize="9" fill={textBright} fontFamily={mono}>{label}</text>
          </g>
        ))}

        {/* Sync queue */}
        <path d="M100 68 L100 96" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v)" />
        <path d="M250 68 L250 96" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v)" />
        <rect x="40" y="98" width="290" height="30" rx="15" fill="none" stroke={accentFaint} />
        <text x="52" y="117" fontSize="9" fill={accent} fontFamily={mono}>offline-first sync queue</text>
        <text x="200" y="117" fontSize="8" fill={text} fontFamily={mono}>works → queues → syncs</text>

        {/* FastAPI core */}
        <rect x="40" y="146" width="290" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="58" y="168" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">fastapi core</text>
        <text x="58" y="186" fontSize="9" fill={text} fontFamily={mono}>4-field intent router · rag gate · user-confirm</text>

        {/* Model ladder */}
        <path d="M330 176 L400 176" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v)" />
        <rect x="402" y="146" width="100" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="414" y="168" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">ollama</text>
        <text x="414" y="184" fontSize="8" fill={text} fontFamily={mono}>router · judge · titles</text>
        <text x="414" y="196" fontSize="8" fill={text} fontFamily={mono}>per-role models</text>

        {/* Storage */}
        <path d="M502 176 L560 176" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v)" />
        <rect x="562" y="146" width="70" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="574" y="168" fontSize="9" fill={textBright} fontFamily={mono}>local</text>
        <text x="574" y="182" fontSize="8" fill={text} fontFamily={mono}>audio +</text>
        <text x="574" y="194" fontSize="8" fill={text} fontFamily={mono}>vectors</text>

        {/* No-cloud statement */}
        <rect x="16" y="216" width="608" height="52" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="238" fontSize="9" fill={text} fontFamily={mono}>no cloud dependency anywhere in the loop — inference, retrieval, sync stay on your machines</text>
        <text x="30" y="256" fontSize="9" fill={accent} fontFamily={mono}>122+ tests · signed-url streaming (tailscale funnel) · systemd deploy</text>
      </svg>
    );
  }

  if (project.slug === "fermas-vscode") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Fermas-VSCode execution engine architecture">
        <defs>
          <marker id="arrow-f" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* Source in */}
        <rect x="40" y="30" width="150" height="46" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="54" y="50" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">source</text>
        <text x="54" y="66" fontSize="8" fill={text} fontFamily={mono}>js/ts · python · rust</text>

        {/* AST parse */}
        <path d="M190 53 L250 53" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f)" />
        <rect x="252" y="30" width="120" height="46" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="264" y="50" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">ast</text>
        <text x="264" y="66" fontSize="8" fill={text} fontFamily={mono}>parse → tree</text>

        {/* Interpreter */}
        <path d="M372 53 L430 53" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f)" />
        <rect x="432" y="20" width="170" height="66" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="446" y="42" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">step interpreter</text>
        <text x="446" y="60" fontSize="8" fill={text} fontFamily={mono}>zero host toolchains</text>
        <text x="446" y="74" fontSize="8" fill={text} fontFamily={mono}>no runtime installs</text>

        {/* Introspection outputs */}
        <path d="M517 86 C 517 130, 460 150, 430 168" fill="none" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f)" />
        <rect x="80" y="170" width="350" height="46" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="94" y="190" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">live introspection</text>
        <text x="94" y="208" fontSize="8" fill={text} fontFamily={mono}>scope watch · pointer badges (left, right, i) · read/write glow · recursion call-tree</text>

        {/* VS Code surfaces */}
        <path d="M255 216 L255 238" stroke={lineFaint} strokeWidth="1" />
        <rect x="80" y="240" width="170" height="36" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="92" y="262" fontSize="9" fill={textBright} fontFamily={mono}>sidebar dock · codelens</text>
        <rect x="260" y="240" width="170" height="36" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="272" y="262" fontSize="9" fill={textBright} fontFamily={mono}>event-loop swimlanes</text>

        <text x="470" y="262" fontSize="9" fill={accent} fontFamily={mono}>microtasks vs macrotasks, live</text>
      </svg>
    );
  }

  if (project.slug === "raintrace") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="RainTrace rainfall mesh architecture">
        <defs>
          <marker id="arrow-r" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* Cameras */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={40 + i * 90} y="24" width="70" height="40" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={52 + i * 90} y="48" fontSize="8" fill={textBright} fontFamily={mono}>cam {i + 1}</text>
          </g>
        ))}
        <text x="40" y="86" fontSize="9" fill={text} fontFamily={mono}>municipal traffic cameras</text>

        {/* Model */}
        <path d="M300 44 L370 44" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r)" />
        <rect x="372" y="18" width="230" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="386" y="40" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">mobilenetv2 + gru</text>
        <text x="386" y="58" fontSize="8" fill={text} fontFamily={mono}>spatiotemporal — video → rain signal</text>

        {/* Lattice */}
        <path d="M487 70 L487 108" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r)" />
        <rect x="40" y="110" width="560" height="88" rx="12" fill="rgba(255,255,255,0.02)" stroke={lineFaint} />
        {Array.from({ length: 7 }).map((_, row) =>
          Array.from({ length: 14 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={56 + col * 38}
              y={122 + row * 11}
              width="30"
              height="7"
              rx="1.5"
              fill={(row + col) % 5 === 0 ? accentFaint : "rgba(255,255,255,0.045)"}
            />
          ))
        )}
        <text x="56" y="212" fontSize="9" fill={text} fontFamily={mono}>100 m micro-lattice road-weather mesh — street-by-street flood awareness</text>

        {/* Privacy flow */}
        <rect x="16" y="228" width="608" height="44" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="248" fontSize="9" fill={text} fontFamily={mono}>privacy-first data flow: the server never knows where rain actually is</text>
        <text x="30" y="264" fontSize="9" fill={accent} fontFamily={mono}>renders streets purely from sparse tower reports — never ground truth</text>
      </svg>
    );
  }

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
            <rect x={n.x} y="60" width="120" height="64" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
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
            <rect x={40 + i * 120} y="28" width="100" height="40" rx="6" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={50 + i * 120} y="52" fontSize="9" fill={textBright} fontFamily={mono}>{label}</text>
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
});
