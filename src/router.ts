import { createBrowserRouter } from "react-router";
import RootError from "@/app/error";
import RootLayout from "@/app/layout";
import RootLoading from "@/app/loading";
import NotFound from "@/app/not-found";

// Unlike Next.js, folders do not create URLs: register every new page here.
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: RootError,
    HydrateFallback: RootLoading,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("@/app/page")).default }),
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
