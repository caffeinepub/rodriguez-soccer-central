import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { Footer } from "./components/soccer/Footer";
import { Navbar } from "./components/soccer/Navbar";
import { useActor } from "./hooks/useActor";
import { useSeedData } from "./hooks/useQueries";
import { HomePage } from "./pages/HomePage";
import { LiveScoresPage } from "./pages/LiveScoresPage";
import { NewsPage } from "./pages/NewsPage";
import { ResultsPage } from "./pages/ResultsPage";
import { TablesPage } from "./pages/TablesPage";

/* ─── Layout wrapper ─────────────────────────────────────────── */
function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster
        toastOptions={{
          style: {
            background: "oklch(0.145 0.015 265)",
            border: "1px solid oklch(0.25 0.02 265)",
            color: "oklch(0.96 0.005 265)",
          },
        }}
      />
    </div>
  );
}

/* ─── Seed-on-mount component ────────────────────────────────── */
function SeedOnMount() {
  const { actor, isFetching } = useActor();
  const { mutate: seed } = useSeedData();

  // biome-ignore lint/correctness/useExhaustiveDependencies: seed is stable
  useEffect(() => {
    if (actor && !isFetching) {
      seed();
    }
  }, [actor, isFetching]);

  return null;
}

/* ─── Routes ─────────────────────────────────────────────────── */
const rootRoute = createRootRoute({
  component: () => (
    <>
      <SeedOnMount />
      <Layout />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const liveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/live",
  component: LiveScoresPage,
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: ResultsPage,
});

const tablesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tables",
  component: TablesPage,
});

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
  component: NewsPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  liveRoute,
  resultsRoute,
  tablesRoute,
  newsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
