import React from "react";

function Nucleus({ x = 300, y = 230, scale = 1, glow = false }) {
  const balls = [
    [0, 0, "#ed3948"],
    [25, -14, "#285ce8"],
    [-25, -15, "#e83b49"],
    [24, 15, "#e83b49"],
    [-24, 16, "#2458df"],
    [0, -29, "#2458df"],
    [0, 29, "#e83b49"],
    [48, 0, "#285ce8"],
    [-48, 0, "#e83b49"],
    [43, -27, "#e83b49"],
    [-43, 28, "#285ce8"],
    [0, 55, "#2458df"],
    [0, -55, "#e83b49"],
    [25, 43, "#e83b49"],
    [-25, -43, "#2458df"],
  ];
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className={glow ? "nucleus-glow" : ""}
    >
      {balls.map(([dx, dy, c], i) => (
        <circle
          key={i}
          cx={dx}
          cy={dy}
          r="15"
          fill={c}
          stroke="#09101d"
          strokeWidth="2"
        />
      ))}
    </g>
  );
}
function Detector({ phase = 0 }) {
  return (
    <g className="detector">
      <path
        d="M400 150 L590 150 L590 330 L400 330 Z M400 150 L450 100 L640 100 L590 150 M590 150 L640 100 L640 280 L590 330"
        fill="#f7fafc"
        fillOpacity=".04"
        stroke="#aeb9c7"
        strokeWidth="2"
      />
      <path
        d="M450 100 L450 280 L640 280"
        fill="none"
        stroke="#aeb9c7"
        strokeWidth="1.5"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${410 + i * 22} 150 L${460 + i * 22} 100`}
          stroke="#b7c1cf"
          strokeWidth=".7"
          opacity=".6"
        />
      ))}
      <text x="445" y="86" className="svg-label">
        Anode
      </text>
      <text x="590" y="355" className="svg-label">
        Cathode
      </text>
      {phase >= 2 && (
        <>
          <path d="M670 100 V315" stroke="#4c8cff" strokeWidth="7" />
          <path d="M656 296 L670 326 L684 296" fill="#4c8cff" />
          <text x="690" y="220" className="svg-label">
            Electric Field
          </text>
        </>
      )}
      {phase >= 1 && (
        <circle
          cx="480"
          cy="238"
          r="10"
          fill="#3b82f6"
          className="charge-dot"
        />
      )}
      {phase >= 3 && (
        <>
          <rect x="492" y="137" width="13" height="8" fill="#ef4444" />
          <text x="515" y="143" className="svg-label">
            (x,y)
          </text>
        </>
      )}
    </g>
  );
}
function Photon({ x1 = 80, y1 = 240, x2 = 400, y2 = 240 }) {
  return (
    <g>
      <path
        d={`M${x1} ${y1} Q${x1 + 35} ${y1 - 22} ${x1 + 70} ${y1} T${x1 + 140} ${y1} T${x1 + 210} ${y1} T${x2} ${y2}`}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="2.5"
        strokeDasharray="7 4"
        className="photon-path"
      />
      <path
        d={`M${x2 - 10} ${y2 - 6} L${x2} ${y2} L${x2 - 10} ${y2 + 6}`}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="2"
      />
    </g>
  );
}
function Compton({ phase }) {
  const count = phase === 0 ? 1 : phase === 1 ? 2 : 5;
  return (
    <>
      <g transform="translate(90 250)">
        <path d="M0 0 L18 -28 L36 0 Z" fill="#facc15" />
        <circle cx="18" cy="-8" r="6" fill="#111827" />
        <text x="-4" y="42" className="svg-label">
          Source
        </text>
      </g>
      <rect
        x="270"
        y="120"
        width="210"
        height="220"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
      />
      <path
        d="M130 250 Q165 225 200 250 T270 250"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="2"
      />
      {Array.from({ length: count }, (_, i) => (
        <g key={i}>
          <path
            d={`M${270 + i * 22} ${250 - i * 20} L${350 + i * 18} ${210 - i * 25}`}
            stroke="#e45b62"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d={`M${270 + i * 22} ${250 - i * 20} L${350 + i * 18} ${290 - i * 8}`}
            stroke="#4c7fc9"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d={`M${270 + i * 22 - 7} ${250 - i * 20} l7 -8 l7 8 l-7 8Z`}
            fill="#ef4444"
          />
        </g>
      ))}
      {phase >= 2 && (
        <g transform="translate(700 235)">
          <circle r="82" fill="#082b91" />
          <ellipse
            rx="83"
            ry="20"
            fill="none"
            stroke="#f97316"
            strokeWidth="12"
          />
          <ellipse
            rx="78"
            ry="15"
            fill="none"
            stroke="#fef08a"
            strokeWidth="5"
            className="heat-ring"
          />
          <circle r="20" fill="#facc15" opacity=".8" />
          <text y="118" textAnchor="middle" className="svg-label">
            Number of photons: {phase === 2 ? 2033 : 1}
          </text>
          <defs>
            <linearGradient id="heat" />
          </defs>
        </g>
      )}
    </>
  );
}
function Coded({ phase }) {
  return (
    <>
      <g transform="translate(90 250)">
        <path d="M0 0 L18 -28 L36 0 Z" fill="#facc15" />
        <circle cx="18" cy="-8" r="6" fill="#111827" />
      </g>
      <rect
        x="310"
        y="145"
        width="190"
        height="190"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="2"
      />
      <path
        d="M130 250 Q170 220 210 250 T300 250"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="2"
      />
      {phase >= 1 && (
        <g>
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={245 + (i % 2) * 18}
              y={135 + i * 27}
              width="7"
              height="18"
              fill="#c8d8ec"
            />
          ))}
          <path
            d="M250 115 V370"
            stroke="#9fc9e8"
            strokeWidth="3"
            strokeDasharray="10 8"
          />
        </g>
      )}
      {phase >= 2 && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${250 + i * 15} 245 L${520 + i * 12} ${150 + i * 38}`}
              stroke="#dc6262"
              strokeWidth="2"
              strokeDasharray="7 5"
            />
          ))}
          <circle cx="700" cy="240" r="72" fill="#08349b" />
          <circle cx="700" cy="240" r="24" fill="#facc15" />
          <text x="700" y="340" textAnchor="middle" className="svg-label">
            Reconstructed image
          </text>
        </g>
      )}
    </>
  );
}
function DecayVisual({ kind, phase }) {
  return (
    <>
      <Nucleus
        x={kind === "alpha" ? 245 : 300}
        y={245}
        scale={1.05}
        glow={kind === "gamma" || phase === 1}
      />
      {kind === "alpha" && (
        <>
          <g transform="translate(620 245)">
            {[
              [0, 0, "#e83b49"],
              [42, -20, "#285ce8"],
              [-42, -20, "#e83b49"],
              [0, 40, "#285ce8"],
            ].map(([x, y, c], i) => (
              <circle key={i} cx={x} cy={y} r="28" fill={c} />
            ))}
          </g>
          <text x="620" y="330" textAnchor="middle" className="svg-label">
            2 Protons · 2 Neutrons
          </text>
          {phase >= 2 && (
            <g className="equation">
              <text x="150" y="430">
                ᴬ_Z X
              </text>
              <text x="330" y="430">
                →
              </text>
              <text x="410" y="430">
                ᴬ⁻⁴_Z⁻² Y
              </text>
              <text x="600" y="430">
                +
              </text>
              <text x="660" y="430">
                ⁴₂He
              </text>
            </g>
          )}
        </>
      )}
      {kind === "beta" && (
        <>
          <circle
            cx="650"
            cy="245"
            r="16"
            fill="#f59e0b"
            className="emitted-particle"
          />
          <text x="650" y="290" textAnchor="middle" className="svg-label">
            Electron
          </text>
          {phase >= 1 && (
            <>
              <circle
                cx="300"
                cy="245"
                r="90"
                fill="none"
                stroke="#d9ed32"
                strokeWidth="4"
                className="highlight-ring"
              />
              <circle cx="500" cy="245" r="13" fill="#22c55e" />
              <text x="500" y="290" textAnchor="middle" className="svg-label">
                Neutrino
              </text>
            </>
          )}
        </>
      )}
      {kind === "gamma" && (
        <>
          <g className="gamma-emission">
            <path
              d="M410 245 q18 -42 36 0 t36 0 t36 0 t36 0 t36 0 t36 0"
              fill="none"
              stroke="#d946ef"
              strokeWidth="3"
              className="gamma-wave gamma-wave-core"
            />
            <path
              d="M410 245 q18 -42 36 0 t36 0 t36 0 t36 0 t36 0 t36 0"
              fill="none"
              stroke="#c026d3"
              strokeWidth="8"
              opacity=".3"
              className="gamma-wave gamma-wave-glow"
            />
            <path
              d="M410 245 q18 -42 36 0 t36 0 t36 0 t36 0 t36 0 t36 0"
              fill="none"
              stroke="#f0abfc"
              strokeWidth="2"
              opacity=".9"
              className="gamma-wave gamma-wave-highlight"
            />
          </g>
          <text x="560" y="300" textAnchor="middle" className="svg-label">
            Gamma photon
          </text>
          <circle
            cx="300"
            cy="245"
            r="92"
            fill="none"
            stroke="#fb923c"
            strokeWidth="12"
            opacity=".3"
            className="glow-ring"
          />
        </>
      )}
    </>
  );
}
function Penetration() {
  return (
    <g>
      <text x="120" y="100" className="svg-label">
        Alpha
      </text>
      <text x="120" y="180" className="svg-label">
        Beta
      </text>
      <text x="120" y="260" className="svg-label">
        Gamma
      </text>
      <path
        d="M220 95 H390 M220 175 H520 M220 255 H760"
        stroke="#f8fafc"
        strokeWidth="4"
      />
      <rect x="390" y="55" width="22" height="245" fill="#d6d3d1" />
      <rect x="520" y="55" width="34" height="245" fill="#94a3b8" />
      <rect x="760" y="55" width="60" height="245" fill="#64748b" />
      <text x="400" y="330" textAnchor="middle" className="svg-label">
        Paper
      </text>
      <text x="535" y="355" textAnchor="middle" className="svg-label">
        Metal
      </text>
      <text x="790" y="355" textAnchor="middle" className="svg-label">
        Concrete
      </text>
    </g>
  );
}

export default function ScienceStage({ scene, progress = 0 }) {
  const dark = true; // Both animations share the Scanner dark-theme palette.
  return (
    <div className={`science-stage ${dark ? "stage-dark" : "stage-light"}`}>
      <header className="stage-heading">
        <h2>{scene.title}</h2>
        <span />
      </header>
      <svg
        viewBox="0 0 960 500"
        role="img"
        aria-label={`${scene.title}: ${scene.subtitle}`}
      >
        {scene.kind === "czt" && (
          <>
            <Detector phase={scene.phase} />
            <Photon x1={80} y1={245} x2={420} y2={245} />
            {scene.phase >= 1 && (
              <text x="55" y="100" className="svg-list">
                {(scene.labels || []).map((v, i) => (
                  <tspan key={v} x="55" dy={i ? 32 : 0}>
                    {v}
                  </tspan>
                ))}
              </text>
            )}
            {scene.phase >= 3 && (
              <>
                <text x="90" y="340" className="equation">
                  z ∝ Δt
                </text>
                <text x="90" y="390" className="equation">
                  (x, y, z) and Eγ
                </text>
              </>
            )}
          </>
        )}
        {scene.kind === "compton" && <Compton phase={scene.phase} />}
        {scene.kind === "coded" && <Coded phase={scene.phase} />}
        {scene.kind === "nucleus" && (
          <>
            <Nucleus x={300} y={245} scale={1.2} glow />
            <text x="660" y="180" className="svg-label">
              Alpha Decay
            </text>
            <text x="660" y="230" className="svg-label">
              Beta Decay
            </text>
            <text x="660" y="280" className="svg-label">
              Gamma Decay
            </text>
          </>
        )}
        {["alpha", "beta", "gamma"].includes(scene.kind) && (
          <DecayVisual kind={scene.kind} phase={scene.phase} />
        )}
        {scene.kind === "penetration" && <Penetration />}
      </svg>
      <p className="stage-caption">{scene.subtitle}</p>
    </div>
  );
}
