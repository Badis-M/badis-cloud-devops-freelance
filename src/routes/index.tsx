import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { ExperienceDescent } from "@/components/ExperienceDescent";
import { Button } from "@/components/ui/button";
import { useGalleryRoom } from "@/hooks/use-gallery-room";
import { gallerySections } from "@/lib/gallery-sections";
import { ScreenRoom } from "@/components/ExperienceRoom";
import { ConsultingSection } from "@/components/ConsultingSection";
import { ExperienceMissions } from "@/components/ExperienceMissions";
import { PRIVACY_PATHS, getPageHead, syncPageMetadata } from "@/lib/site-metadata";
import {
  english,
  readLanguage,
  saveLanguage,
  LANGUAGE_KEY,
  type Language,
} from "@/lib/site-language";

export const Route = createFileRoute("/")({
  head: () => getPageHead("fr"),
  component: Index,
});

function Index() {
  const { ready, visit, follow, leave, selectMission } = useGalleryRoom();
  const [language, setLanguage] = useState<Language>("fr");
  const scrollAnchor = useRef<{ element: Element; reader: HTMLElement | null; top: number } | null>(
    null,
  );
  const t = (text: string) => (language === "en" ? (english[text] ?? text) : text);

  const capturePosition = () => {
    const reader = document.querySelector<HTMLElement>("dialog[open] .room-reader");
    const headerBottom =
      reader?.getBoundingClientRect().top ??
      document.querySelector(".strates-header")?.getBoundingClientRect().bottom ??
      0;
    const candidates = Array.from(
      (reader ?? document).querySelectorAll(
        "section h1, section h2, section h3, section p, article, .timeline-step, footer",
      ),
    );
    const element = candidates.find((item) => {
      const rect = item.getBoundingClientRect();
      return rect.bottom > headerBottom && rect.top < window.innerHeight;
    });
    if (element)
      scrollAnchor.current = {
        element,
        reader,
        top: element.getBoundingClientRect().top - (reader?.getBoundingClientRect().top ?? 0),
      };
  };

  const selectLanguage = (next: Language) => {
    if (next === language) return;
    capturePosition();
    setLanguage(next);
    try {
      saveLanguage(window.localStorage, next);
    } catch {
      /* Storage may be blocked. */
    }
  };

  useEffect(() => {
    try {
      setLanguage(readLanguage(window.localStorage));
    } catch {
      /* Keep French as the default. */
    }
    const sync = (event: StorageEvent) => {
      if (event.key !== LANGUAGE_KEY) return;
      capturePosition();
      setLanguage(event.newValue === "en" ? "en" : "fr");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useLayoutEffect(() => {
    syncPageMetadata(language);
    const anchor = scrollAnchor.current;
    if (anchor?.element.isConnected) {
      (anchor.reader ?? window).scrollBy({
        top:
          anchor.element.getBoundingClientRect().top -
          (anchor.reader?.getBoundingClientRect().top ?? 0) -
          anchor.top,
        behavior: "instant",
      });
    }
    scrollAnchor.current = null;
  }, [language]);

  const languageSelector = (
    <div
      role="group"
      aria-label={language === "fr" ? "Langue du site" : "Site language"}
      className="flex shrink-0 items-center"
    >
      {(["fr", "en"] as const).map((value, index) => (
        <span key={value} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="text-muted-foreground">
              /
            </span>
          )}
          <Button
            type="button"
            variant="ghost"
            aria-label={value === "fr" ? "Français" : "English"}
            aria-pressed={language === value}
            lang={value}
            onClick={() => selectLanguage(value)}
            className={`h-11 min-w-11 rounded-none px-2 hover:bg-transparent hover:text-foreground ${language === value ? "font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4" : "text-muted-foreground"}`}
          >
            {value.toUpperCase()}
          </Button>
        </span>
      ))}
    </div>
  );

  return (
    <div
      data-gallery-ready={ready ? "" : undefined}
      onClick={follow}
      className="strates min-h-screen bg-background text-foreground"
    >
      <a className="skip-link" href="#main-content">
        {t("Aller au contenu")}
      </a>
      <header className="strates-header">{languageSelector}</header>

      <main id="main-content" tabIndex={-1}>
        {/* Home */}
        <ExperienceDescent language={language} translate={t} reading={visit !== null} />
        {gallerySections.map(({ id, title }) => {
          const open = visit?.id === id;
          return (
            <ScreenRoom
              key={id}
              id={id}
              title={t(title)}
              open={open}
              source={open ? visit.source : null}
              onLeave={leave}
              backLabel={t("Retour à la galerie")}
              languageSelector={open && languageSelector}
            >
              {id === "experiences" ? (
                <ExperienceMissions
                  interactive={open}
                  index={open ? visit.mission : 0}
                  onSelect={selectMission}
                  language={language}
                  translate={t}
                />
              ) : (
                <ConsultingSection section={id} language={language} translate={t} active={open} />
              )}
            </ScreenRoom>
          );
        })}
      </main>
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/15 px-6 py-6 text-xs text-primary-foreground/75 md:px-10">
          <span>© {new Date().getFullYear()} Badis Merakchi</span>
          <a
            href={PRIVACY_PATHS[language]}
            className="inline-flex min-h-8 items-center underline underline-offset-4 hover:text-primary-foreground"
          >
            {t("Confidentialité")}
          </a>
          <span>Cloud · DevOps · Platform</span>
        </div>
      </footer>
    </div>
  );
}
