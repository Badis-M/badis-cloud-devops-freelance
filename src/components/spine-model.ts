import areaLightsUrl from "./area-lights.bin?url";
import { previewModelPath } from "./spine-preview";

function waitForConnection(signal: AbortSignal) {
  signal.throwIfAborted();
  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resume, 400);
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("online", resume);
      signal.removeEventListener("abort", cancel);
    }
    function resume() {
      if (!navigator.onLine) return;
      cleanup();
      resolve();
    }
    function cancel() {
      cleanup();
      reject(signal.reason);
    }
    window.addEventListener("online", resume);
    signal.addEventListener("abort", cancel, { once: true });
  });
}

export async function fetchSpineModel(source: URL, signal: AbortSignal): Promise<ArrayBuffer> {
  async function read() {
    const response = await fetch(source, { signal });
    if (!response.ok) throw new Error(`Spine model returned HTTP ${response.status}`);
    return response.arrayBuffer();
  }
  try {
    return await read();
  } catch (error) {
    // A reset can also interrupt the body after the CDN has already returned 200.
    if (signal.aborted || !(error instanceof TypeError)) throw error;
    await waitForConnection(signal);
    return read();
  }
}

// Begin every first-frame transfer together, at the edge of the gallery.
export async function prepareSpineAssets(phone: boolean, hasStops: boolean, signal: AbortSignal) {
  const fullPath = phone ? "/models/spine-mobile.glb" : "/models/spine.glb";
  const usePreview = phone && hasStops;
  const firstPath = usePreview ? previewModelPath : fullPath;
  const firstScan = fetchSpineModel(new URL(firstPath, location.origin), signal).catch(
    (error: unknown) => {
      if (!usePreview || signal.aborted) throw error;
      console.warn("Spine preview unavailable, loading the detailed scan", error);
      return null;
    },
  );
  const [firstBytes, tableBytes, { GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    firstScan,
    fetchSpineModel(new URL(areaLightsUrl, location.origin), signal),
    import("three/addons/loaders/GLTFLoader.js"),
    import("three/addons/libs/meshopt_decoder.module.js"),
  ]);
  signal.throwIfAborted();
  return {
    firstBytes,
    firstPath,
    fullPath,
    phone,
    loader: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
    tableBytes,
  };
}
