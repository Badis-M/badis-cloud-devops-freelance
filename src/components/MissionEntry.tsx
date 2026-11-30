import { ChevronDown } from "lucide-react";
import { ArchitectureStack } from "./ArchitectureStack";
import { missionScreens, type Language } from "@/lib/site-language";

function SignalDisplay({ data }: { data: boolean }) {
  const offsets = [0, 1, 2, 3, 4, 5];
  return (
    <svg className="mission-signal" viewBox="0 0 400 180" aria-hidden="true">
      <defs>
        <pattern
          id={data ? "data-grid" : "db-grid"}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r=".9" fill="currentColor" opacity=".34" />
        </pattern>
      </defs>
      <rect width="400" height="180" fill={`url(#${data ? "data-grid" : "db-grid"})`} />
      {data ? (
        <>
          {offsets.map((i) => (
            <path
              key={i}
              d={`M18 ${30 + i * 22} C85 ${30 + i * 22} 72 88 135 ${82 + i * 3} S240 ${76 + i * 4} 273 ${84 + i * 2}`}
              fill="none"
              stroke="currentColor"
              opacity={0.35 + i * 0.09}
            />
          ))}
          {[36, 69, 101, 64, 111].map((h, i) => (
            <rect
              key={i}
              x={285 + i * 18}
              y={145 - h}
              width="12"
              height={h}
              fill="currentColor"
              opacity={0.45 + i * 0.11}
            />
          ))}
        </>
      ) : (
        <>
          {[76, 296].map((x, i) => (
            <g key={x} fill="var(--screen-graph-bg)" stroke="currentColor" strokeWidth="1.5">
              {offsets.slice(0, 4).map((n) => (
                <g key={n} transform={`translate(${x} ${115 - n * 13 - i * 4})`}>
                  <path d="M-39 0v9c0 15 78 15 78 0V0" />
                  <ellipse rx="39" ry="12" />
                </g>
              ))}
            </g>
          ))}
          {[64, 83, 102, 121].map((y, i) => (
            <path
              key={y}
              d={`M120 ${y}h26l14 ${8 - i * 4}h55l13 ${-8 + i * 4}h25`}
              fill="none"
              stroke="currentColor"
              strokeDasharray={i % 2 ? "2 5" : undefined}
            />
          ))}
        </>
      )}
    </svg>
  );
}

export function MissionEntry({
  index: i,
  language,
  translate: t,
}: {
  index: number;
  language: Language;
  translate: (text: string) => string;
}) {
  const mission = missionScreens[i]!;
  return (
    <article
      id={`mission-${i + 1}`}
      className="mission-entry client-case"
      aria-labelledby={`screen-${i}`}
    >
      <div className="client-case-meta">
        <span>{mission.name}</span>
        <span>{mission.focus[language]}</span>
      </div>
      <h3 id={`screen-${i}`}>{mission.title[language]}</h3>
      {mission.body[language].map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <ul className="case-tools" aria-label={t("Technologies")}>
        {mission.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <details className="case-detail">
        <summary>
          {t("Détails techniques")}
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className="case-detail-body">
          <dl className="case-specifications">
            {mission.details[language].map(([subject, description], index) => (
              <div key={index}>
                <dt>{subject}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          {mission.name === "Avaloq" && <ArchitectureStack translate={t} />}
          {(mission.name === "Swissquote" || mission.name === "IEC") && (
            <figure>
              <SignalDisplay data={mission.name === "IEC"} />
              <figcaption>{mission.tools}</figcaption>
            </figure>
          )}
        </div>
      </details>
    </article>
  );
}
