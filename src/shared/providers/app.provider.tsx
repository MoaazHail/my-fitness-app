import type { ReactNode } from "react";
import ReactQueryProvider from "./query-client.provider";

// Compose all global providers here.
export default function AppProvider({ children }: { children: ReactNode }) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
