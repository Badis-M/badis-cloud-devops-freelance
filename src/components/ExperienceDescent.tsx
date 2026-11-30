import { useEffect, useRef, useState } from "react";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";
import { TrefoilOpening } from "./TrefoilOpening";
import { MissionSpine } from "./MissionSpine";
import { type Language } from "@/lib/site-language";
import { gallerySections, type GallerySection } from "@/lib/gallery-sections";
import "./experience-descent.css";

type Translate = (text: string) => string;

function AmbientSound({ translate: t }: { translate: Translate }) {
  const context = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false),
    [failed, setFailed] = useState(false);
  const stop = () => {
    const audio = context.current;
    context.current = null;
    if (audio && audio.state !== "closed") void audio.close().catch(() => {});
  };
  useEffect(() => {
    const silence = () => {
      if (document.hidden) {
        stop();
        setOn(false);
      }
    };
    document.addEventListener("visibilitychange", silence);
    return () => {
      document.removeEventListener("visibilitychange", silence);
      stop();
    };
  }, []);
  async function toggle() {
    if (context.current) {
      stop();
      setOn(false);
      return;
    }
    setFailed(false);
    try {
      const audio = new AudioContext();
      context.current = audio;
      await audio.resume();
      if (context.current !== audio) return;
      // Original, slowly beating intervals. Audio runs only after a visitor opts in.
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0, audio.currentTime);
      gain.gain.linearRampToValueAtTime(0.09, audio.currentTime + 1.25);
      gain.connect(audio.destination);
      [55, 82.41, 110.2, 130.81, 164.81].forEach((frequency, i) => {
        const oscillator = audio.createOscillator(),
          voice = audio.createGain();
        oscillator.type = i === 0 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        voice.gain.value = 0.18;
        oscillator.connect(voice);
        voice.connect(gain);
        oscillator.start();
        const breath = audio.createOscillator(),
          depth = audio.createGain();
        breath.frequency.value = 0.07 + i * 0.024;
        depth.gain.value = 0.13;
        breath.connect(depth);
        depth.connect(voice.gain);
        breath.start();
      });
      setOn(true);
    } catch {
      stop();
      setOn(false);
      setFailed(true);
    }
  }
  return (
    <div className="descent-audio">
      <button type="button" aria-pressed={on} onClick={toggle}>
        {on ? <Volume2 size={15} /> : <VolumeX size={15} />} {t("Ambiance sonore")}
      </button>
      {failed && <span role="status">{t("Audio indisponible")}</span>}
    </div>
  );
}

function ScreenGallery({ translate: t, reading }: { translate: Translate; reading: boolean }) {
  const [preview, setPreview] = useState<GallerySection | null>(null);
  const touch = useRef<HTMLAnchorElement | null>(null);
  const pointerType = useRef("");

  useEffect(() => {
    const dismissTouch = (event: Event) => {
      if (
        !touch.current ||
        (event.type === "pointerdown" &&
          event.target instanceof Node &&
          touch.current.contains(event.target))
      )
        return;
      touch.current = null;
      setPreview(null);
    };
    document.addEventListener("pointerdown", dismissTouch, true);
    window.addEventListener("scroll", dismissTouch, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", dismissTouch, true);
      window.removeEventListener("scroll", dismissTouch);
    };
  }, []);

  return (
    <div id="spine-sections" className="screen-gallery">
      {gallerySections.map(({ id, title, teaser, action }) => (
        <article tabIndex={-1} className="screen-stop" key={id} id={`station-${id}`}>
          <div className="panel-viewport">
            <h2 className="section-panel">
              <a
                href={`#${id}`}
                aria-haspopup="dialog"
                aria-controls={id}
                aria-labelledby={`panel-title-${id}`}
                aria-describedby={`panel-teaser-${id}`}
                data-preview={!reading && preview === id ? "" : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setPreview(id);
                }}
                onPointerLeave={(event) => {
                  if (
                    event.pointerType !== "touch" &&
                    !event.currentTarget.matches(":focus-visible")
                  )
                    setPreview((current) => (current === id ? null : current));
                }}
                onPointerDown={(event) => {
                  pointerType.current = event.pointerType;
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setPreview(id);
                }}
                onBlur={() => {
                  setPreview((current) => (current === id ? null : current));
                  if (touch.current?.hash === "#" + id) touch.current = null;
                }}
                onClick={(event) => {
                  if (
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  // WebKit can label a tap's synthesized click as a mouse event.
                  const type =
                    pointerType.current || (event.nativeEvent as PointerEvent).pointerType;
                  pointerType.current = "";
                  if (
                    event.detail > 0 &&
                    type === "touch" &&
                    touch.current !== event.currentTarget
                  ) {
                    event.preventDefault();
                    touch.current = event.currentTarget;
                    setPreview(id);
                    return;
                  }
                  touch.current = null;
                }}
              >
                <span className="panel-title" id={`panel-title-${id}`}>
                  {t(title)}
                </span>
                <span className="panel-teaser" id={`panel-teaser-${id}`}>
                  {t(teaser)}
                </span>
                <span className="panel-action" aria-hidden="true">
                  {t(action)} ↗
                </span>
              </a>
            </h2>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ExperienceDescent({
  language,
  translate: t,
  reading,
}: {
  language: Language;
  translate: Translate;
  reading: boolean;
}) {
  return (
    <div className="descent-sequence">
      <TrefoilOpening language={language} />
      <section
        className="descent"
        data-reading={reading ? "" : undefined}
        aria-labelledby="descent-title"
      >
        <div className="descent-view" aria-hidden="true">
          <MissionSpine />
        </div>
        <div className="descent-entry">
          <div className="descent-entry-content">
            <div className="trefoil-optical-source">
              <div className="descent-copy">
                <p className="descent-kicker">
                  {t("Consultant Cloud & DevOps · France, Suisse romande, remote")}
                </p>
                <h1 id="descent-title">
                  {t("Du code à la")} <em>{t("production.")}</em>
                </h1>
                <p className="descent-deck">
                  {t(
                    "J’aide vos équipes à rendre leur infrastructure reproductible, à fiabiliser leurs déploiements et à garder la maîtrise de leur plateforme.",
                  )}
                </p>
                <div className="strates-actions">
                  <a href="#station-experiences" className="descent-link">
                    {t("Descendre vers mes missions")} <ArrowDown size={16} />
                  </a>
                </div>
              </div>
              <div className="descent-bottom">
                <a href="#prestations">{t("Explorer les prestations")}</a>
                <AmbientSound translate={t} />
              </div>
            </div>
          </div>
        </div>
        <ScreenGallery translate={t} reading={reading} />
      </section>
    </div>
  );
}
