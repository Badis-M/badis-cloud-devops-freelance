import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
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

it("previews a touch even when the browser reports the subsequent click as a mouse", async () => {
  await mount();
  const link = screen.getByRole("link", { name: "Contact" });
  const tap = () => {
    const down = new MouseEvent("pointerdown", { bubbles: true });
    Object.defineProperty(down, "pointerType", { value: "touch" });
    fireEvent(link, down);
    const click = new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 });
    Object.defineProperty(click, "pointerType", { value: "mouse" });
    fireEvent(link, click);
  };
  tap();
  expect(link).toHaveAttribute("data-preview");
  expect(screen.getByRole("status")).toHaveTextContent("gallery");
  tap();
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("contact/0"));
});
