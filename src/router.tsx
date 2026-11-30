import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  let firstClientRender = true;
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: ({ location }) => {
      if (typeof window === "undefined" || !firstClientRender) return true;
      firstClientRender = false;
      // The server's inline script already restored this document. Hydration must not
      // rewind a gesture made since first paint. Hash destinations keep their normal handling.
      return location.pathname !== "/" || Boolean(location.hash);
    },
    defaultPreloadStaleTime: 0,
  });

  return router;
};
