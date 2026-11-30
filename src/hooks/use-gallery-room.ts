import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation, useNavigate, useRouter } from "@tanstack/react-router";
import { galleryDestination } from "@/lib/gallery-sections";

declare module "@tanstack/history" {
  interface HistoryState {
    galleryRoomEntry?: boolean;
  }
}

export function useGalleryRoom() {
  const [ready, setReady] = useState(false);
  const [source, setSource] = useState<HTMLAnchorElement | null>(null);
  const returnStation = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const navigate = useNavigate({ from: "/" });
  const hash = useLocation({ select: (location) => location.hash });
  const destination = ready ? galleryDestination("#" + hash) : null;
  const visit = destination && { ...destination, source };

  useEffect(() => {
    setReady(typeof window.HTMLDialogElement?.prototype.showModal === "function");
  }, []);

  const openId = visit?.id;
  useLayoutEffect(() => {
    if (openId) return;
    setSource(null);
    const station = returnStation.current;
    if (station) {
      returnStation.current = null;
      station.scrollIntoView({ block: "center", behavior: "instant" });
      station.focus({ preventScroll: true });
    }
  }, [openId]);

  function follow(event: MouseEvent<HTMLElement>) {
    if (
      !ready ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
        : null;
    if (!link || !galleryDestination(link.hash)) return;
    event.preventDefault();
    // A link inside a closing dialog cannot receive focus when returning to the gallery.
    setSource(link.closest("dialog") ? null : link);
    void navigate({
      hash: link.hash.slice(1),
      search: true,
      replace: !!visit,
      resetScroll: false,
      hashScrollIntoView: false,
      state: (previous) => ({
        ...previous,
        galleryRoomEntry: !visit || !!previous.galleryRoomEntry,
      }),
    });
  }

  function selectMission(index: number) {
    // Keep one gallery history entry while the visitor browses cases within the reader.
    void navigate({
      hash: "mission-" + (index + 1),
      search: true,
      state: true,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });
  }

  function leave() {
    if (!visit) return;
    returnStation.current = source ? null : document.getElementById("station-" + visit.id);
    if (router.history.location.state.galleryRoomEntry) {
      router.history.back();
    } else {
      // Direct links have no originating gallery entry to go back to.
      void navigate({
        hash: "station-" + visit.id,
        search: true,
        replace: true,
        resetScroll: false,
        hashScrollIntoView: false,
      });
    }
  }
  return { ready, visit, follow, leave, selectMission };
}
