import { ArrowRight } from "lucide-react";
import { missionScreens, type Language } from "@/lib/site-language";
import { MissionEntry } from "./MissionEntry";

export function ExperienceMissions({
  interactive,
  index,
  onSelect,
  language,
  translate,
}: {
  interactive: boolean;
  index: number;
  onSelect: (index: number) => void;
  language: Language;
  translate: (text: string) => string;
}) {
  return (
    <section className="client-room">
      <header className="client-intro">
        <div>
          <h2>{translate("Missions clients")}</h2>
          <p>
            {translate(
              "Pendant quatre ans chez Oracle à Genève, j’ai aidé des équipes suisses à automatiser leurs déploiements, à migrer leurs bases de données et à exploiter leurs données métier.",
            )}
          </p>
        </div>
        <a href="#contact" className="room-text-link">
          {translate("Discuter d’un projet similaire")} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </header>
      <div className="client-spread">
        <nav className="client-index" aria-labelledby="room-title-experiences">
          {missionScreens.map((mission, i) =>
            interactive ? (
              <button
                type="button"
                key={mission.name}
                aria-pressed={index === i}
                aria-controls="room-mission"
                onClick={() => onSelect(i)}
              >
                {mission.name}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <a key={mission.name} href={`#mission-${i + 1}`}>
                {mission.name}
              </a>
            ),
          )}
        </nav>
        <div id="room-mission" className="client-cases">
          {interactive ? (
            <MissionEntry key={index} index={index} language={language} translate={translate} />
          ) : (
            missionScreens.map((mission, i) => (
              <MissionEntry
                key={mission.name}
                index={i}
                language={language}
                translate={translate}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
