import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import type { GallerySection } from "@/lib/gallery-sections";
import { useSectionEntrance } from "@/hooks/use-section-entrance";
import "./experience-room.css";

function enterScreen(source: HTMLAnchorElement | null, interior: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return [];
  if (!source?.closest(".section-panel")) {
    return [interior.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, fill: "both" })];
  }
  const scene = source.closest(".descent[data-world-panels]")?.querySelector(".spine-canvas");
  const surface = scene instanceof HTMLElement ? scene : source.parentElement!;
  const card = source.getBoundingClientRect();
  const frame = surface.getBoundingClientRect();
  const viewport = interior.getBoundingClientRect();
  const scale = Math.max(
    1.65,
    (1.2 * viewport.width) / Math.max(1, card.width),
    (1.2 * viewport.height) / Math.max(1, card.height),
  );
  const dx = viewport.width / 2 - frame.left - scale * (card.left + card.width / 2 - frame.left);
  const dy = viewport.height / 2 - frame.top - scale * (card.top + card.height / 2 - frame.top);
  // Enlarge the actual rendered pixels, including reflections, about the selected face.
  const duration = 780;
  return [
    surface.animate(
      [
        { transformOrigin: "0 0", transform: "translate(0, 0) scale(1)" },
        { transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ],
      { duration, easing: "cubic-bezier(.46,.04,.32,1)", fill: "both" },
    ),
    interior.animate(
      [
        { opacity: 0, transform: "scale(.96)" },
        { opacity: 0, transform: "scale(.96)", offset: 0.33 },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration, easing: "ease-in-out", fill: "both" },
    ),
  ];
}

export function ScreenRoom({
  id,
  title,
  backLabel,
  open,
  source,
  onLeave,
  languageSelector,
  children,
}: {
  id: GallerySection;
  title: string;
  backLabel: string;
  open: boolean;
  source: HTMLAnchorElement | null;
  onLeave: () => void;
  languageSelector: ReactNode;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const interiorRef = useRef<HTMLDivElement>(null);
  const readerRef = useSectionEntrance(open);
  const animations = useRef<Animation[]>([]);
  const leaving = useRef(false);

  useLayoutEffect(() => {
    if (!open) return;
    leaving.current = false;
    const dialog = dialogRef.current!;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    dialog.showModal();
    readerRef.current?.scrollTo?.({ top: 0, behavior: "instant" });
    animations.current = enterScreen(source, interiorRef.current!);
    // Rotation or a viewport resize invalidates the captured position of the card.
    const settle = () => {
      for (const animation of animations.current) animation.finish();
      if (!leaving.current) {
        for (const animation of animations.current) animation.cancel();
        animations.current = [];
      }
    };
    window.addEventListener("resize", settle);
    return () => {
      window.removeEventListener("resize", settle);
      for (const animation of animations.current) animation.cancel();
      animations.current = [];
      dialog.close();
      root.style.overflow = overflow;
      if (source?.isConnected) source.focus({ preventScroll: true });
    };
  }, [source, open, readerRef]);

  function leave() {
    if (leaving.current) return;
    leaving.current = true;
    if (
      animations.current.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onLeave();
      return;
    }
    for (const animation of animations.current) animation.reverse();
    // A second click or Escape during the approach should retrace only the distance travelled.
    void animations.current[0]!.finished.then(onLeave, () => {});
  }

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-labelledby={`room-title-${id}`}
      className="experience-room"
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
    >
      <div ref={interiorRef} className="room-interior">
        <header className="room-header">
          {open ? (
            <button type="button" onClick={leave}>
              <ArrowLeft size={18} aria-hidden="true" />
              {backLabel}
            </button>
          ) : (
            <a href={`#station-${id}`}>
              <ArrowLeft size={18} aria-hidden="true" />
              {backLabel}
            </a>
          )}
          <div className="room-header-tools">
            <h2 id={`room-title-${id}`}>{title}</h2>
            {languageSelector}
          </div>
        </header>
        <div className="room-reader" ref={readerRef}>
          {children}
        </div>
      </div>
    </dialog>
  );
}
