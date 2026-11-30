import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ExperienceDescent } from "@/components/ExperienceDescent";
import { useGalleryRoom } from "@/hooks/use-gallery-room";

vi.mock("@/components/TrefoilOpening", () => ({ TrefoilOpening: () => null }));
vi.mock("@/components/MissionSpine", () => ({ MissionSpine: () => null }));

beforeEach(() => {
  vi.stubGlobal(
    "HTMLDialogElement",
    class extends HTMLElement {
      showModal() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function Gallery() {
  const { ready, visit, follow, leave, selectMission } = useGalleryRoom();
  return (
    <div onClick={follow}>
      <ExperienceDescent language="fr" translate={(value) => value} reading={!!visit} />
      {ready && <output>{visit ? visit.id + "/" + visit.mission : "gallery"}</output>}
      {visit && (
        <>
          <button onClick={() => selectMission(2)}>Third case</button>
          <button onClick={leave}>Close</button>
        </>
      )}
    </div>
  );
}

async function mount(url = "/") {
  const root = createRootRoute();
  const route = createRoute({ getParentRoute: () => root, path: "/", component: Gallery });
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = createRouter({ routeTree: root.addChildren([route]), history });
  render(<RouterProvider router={router} />);
  await screen.findByRole("status");
  return history;
}

it("keeps the selected case in the address and restores it after reload or Forward", async () => {
  const history = await mount();
  fireEvent.click(screen.getByRole("link", { name: "Expériences" }));
  await screen.findByText("experiences/0");
  fireEvent.click(screen.getByRole("button", { name: "Third case" }));
  await screen.findByText("experiences/2");
  const href = history.location.href;
  expect(href).toBe("/#mission-3");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  await screen.findByText("gallery");
  expect(history.location.href).toBe("/");
  act(() => history.forward());
  await screen.findByText("experiences/2");
  cleanup();
  await mount(href);
  await screen.findByText("experiences/2");
});

function pointer(link: HTMLElement, event: string, type: string) {
  const pointerEvent = new MouseEvent(event, { bubbles: true });
  Object.defineProperty(pointerEvent, "pointerType", { value: type });
  fireEvent(link, pointerEvent);
}

it("lets touch scroll and opens on the first tap, including a synthesized mouse click", async () => {
  await mount();
  const link = screen.getByRole("link", { name: "Contact" });
  pointer(link, "pointerover", "touch");
  pointer(link, "pointerdown", "touch");
  pointer(link, "pointercancel", "touch");
  expect(link).not.toHaveAttribute("data-preview");
  expect(screen.getByRole("status")).toHaveTextContent("gallery");

  pointer(link, "pointerdown", "touch");
  pointer(link, "pointerup", "touch");
  fireEvent.click(link, { detail: 1 });
  await screen.findByText("contact/0");
});

it("previews with the mouse and opens on click", async () => {
  await mount();
  const link = screen.getByRole("link", { name: "Profil" });
  pointer(link, "pointerover", "mouse");
  expect(link).toHaveAttribute("data-preview");
  expect(screen.getByRole("status")).toHaveTextContent("gallery");
  pointer(link, "pointerout", "mouse");
  expect(link).not.toHaveAttribute("data-preview");
  pointer(link, "pointerover", "mouse");
  fireEvent.click(link);
  await screen.findByText("profil/0");
});
