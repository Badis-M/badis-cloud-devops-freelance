import { useState } from "react";
import { Layers3 } from "lucide-react";

const layers = [
  {
    id: "infra",
    title: "Infra",
    surface: "url(#infra-face)",
    traces: "M20 30H90V68H142V100H186 M20 118H62V174H175",
  },
  {
    id: "platform",
    title: "Plateforme",
    surface: "url(#platform-face)",
    traces: "M15 55H61V100H165 M28 146H90V134H175",
  },
  {
    id: "delivery",
    title: "CI/CD",
    surface: "url(#delivery-face)",
    traces: "M20 52H66V84H112V112H181 M20 130H67V157H157",
  },
] as const;

export function ArchitectureStack({ translate: t }: { translate: (text: string) => string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className="architecture-stack" data-expanded={expanded}>
      <svg
        viewBox="0 0 480 340"
        role="img"
        aria-label={t("Architecture en trois couches : infrastructure, plateforme et livraison.")}
      >
        <defs>
          <linearGradient id="infra-face" x2="100%" y2="100%">
            <stop stopColor="#9380cb" />
            <stop offset="1" stopColor="#514371" />
          </linearGradient>
          <linearGradient id="platform-face" x2="100%" y2="80%">
            <stop stopColor="#7364a8" />
            <stop offset=".6" stopColor="#b79adc" />
            <stop offset="1" stopColor="#6f5c99" />
          </linearGradient>
          <linearGradient id="delivery-face" x2="95%" y2="60%">
            <stop stopColor="#8975b3" />
            <stop offset=".38" stopColor="#d0b5ed" />
            <stop offset=".52" stopColor="#efe0ff" />
            <stop offset="1" stopColor="#a386c7" />
          </linearGradient>
          <pattern id="stack-mesh" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
            <path
              d="M12.5 0H0V12.5"
              fill="none"
              stroke="#432e5f"
              strokeOpacity=".53"
              strokeWidth=".8"
            />
          </pattern>
          <pattern id="plot-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".8" fill="#c6a9dc" opacity=".34" />
          </pattern>
          <radialGradient id="plate-halo">
            <stop stopColor="#8559b9" stopOpacity=".33" />
            <stop offset="1" stopColor="#8559b9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="7" y="12" width="466" height="316" fill="url(#plot-dots)" />
        <ellipse cx="240" cy="190" rx="228" ry="145" fill="url(#plate-halo)" />
        <g fill="none" stroke="#877a9b" strokeWidth=".75" opacity=".52">
          <path d="M25 29h12m-6 -6v12 M443 29h12m-6 -6v12 M25 314h12m-6 -6v12 M443 314h12m-6 -6v12" />
          <path d="m44 211 195 88 196 -88 M240 22v294" strokeDasharray="2 6" />
        </g>
        {layers.map((layer, i) => (
          <g key={layer.id} transform={`translate(0 ${172 - i * 27})`}>
            <g className={`stack-layer stack-layer--${layer.id}`}>
              <path
                d="m64 0 176 77 176 -77v10l-176 78L64 10Z"
                fill="#40324f"
                stroke="#a48ab9"
                strokeWidth=".7"
              />
              <path d="m64 0 176 77v11L64 10Z" fill="#79628c" />
              <path
                d="m64 0 176 -77 176 77 -176 77Z"
                fill={layer.surface}
                stroke="#e1cbed"
                strokeWidth="1.1"
              />
              <g transform="matrix(.88 .385 -.88 .385 240 -77)">
                <rect width="200" height="200" fill="url(#stack-mesh)" />
                <path d={layer.traces} fill="none" stroke="#6b4c85" strokeWidth="3" />
                <path
                  className="stack-signal"
                  d={layer.traces}
                  pathLength="100"
                  fill="none"
                  stroke="#fff1ff"
                  strokeLinecap="round"
                  strokeWidth="3.2"
                />
                {[35, 57, 79].map((x) => (
                  <rect key={x} x={x} y="35" width="14" height="9" rx="1" fill="#634d7c" />
                ))}
                <rect
                  x="111"
                  y="112"
                  width="27"
                  height="27"
                  fill="#685078"
                  stroke="#e6c6fb"
                  strokeWidth="2"
                />
              </g>
              <path d="m240 80 165 -73" stroke="#e1c6f6" strokeWidth=".9" />
            </g>
          </g>
        ))}
      </svg>
      <figcaption className="stack-caption">
        <span className="stack-key">
          {layers.map((layer) => (
            <span key={layer.id}>{t(layer.title)}</span>
          ))}
        </span>
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <Layers3 size={15} aria-hidden="true" />
          {t(expanded ? "Rassembler les couches" : "Déplier les couches")}
        </button>
      </figcaption>
    </figure>
  );
}
