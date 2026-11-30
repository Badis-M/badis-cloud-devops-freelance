import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchSpineModel } from "../components/spine-model";

const source = new URL("https://example.test/models/spine.glb");
const bytes = new ArrayBuffer(3);
const response = { ok: true, arrayBuffer: async () => bytes };

describe("spine model transfer", () => {
  const fetchModel = vi.fn();
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", fetchModel.mockReset());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("recovers if the body is interrupted after successful headers", async () => {
    fetchModel
      .mockResolvedValueOnce({
        ok: true,
        arrayBuffer: async () => {
          throw new TypeError("Lost connection");
        },
      })
      .mockResolvedValueOnce(response);
    const pending = fetchSpineModel(source, new AbortController().signal);
    await vi.runAllTimersAsync();
    expect(await pending).toBe(bytes);
    expect(fetchModel).toHaveBeenCalledTimes(2);
  });

  it("waits for connectivity before retrying an offline request", async () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    fetchModel.mockRejectedValueOnce(new TypeError("Offline")).mockResolvedValueOnce(response);
    const pending = fetchSpineModel(source, new AbortController().signal);
    await vi.runAllTimersAsync();
    expect(fetchModel).toHaveBeenCalledTimes(1);
    online.mockReturnValue(true);
    window.dispatchEvent(new Event("online"));
    expect(await pending).toBe(bytes);
  });

  it("cancels a pending retry when the document goes away", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    fetchModel.mockRejectedValueOnce(new TypeError("Offline"));
    const controller = new AbortController();
    const pending = fetchSpineModel(source, controller.signal);
    await vi.runAllTimersAsync();
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
    window.dispatchEvent(new Event("online"));
    expect(fetchModel).toHaveBeenCalledTimes(1);
  });

  it("reports a persistent transfer failure after the second attempt", async () => {
    fetchModel.mockRejectedValue(new TypeError("Connection reset"));
    const result = expect(fetchSpineModel(source, new AbortController().signal)).rejects.toThrow(
      "Connection reset",
    );
    await vi.runAllTimersAsync();
    await result;
    expect(fetchModel).toHaveBeenCalledTimes(2);
  });

  it("reports an HTTP error without repeating the request", async () => {
    fetchModel.mockResolvedValue({ ok: false, status: 404 });
    await expect(fetchSpineModel(source, new AbortController().signal)).rejects.toThrow("HTTP 404");
    expect(fetchModel).toHaveBeenCalledTimes(1);
  });
});
