"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { initialWorkspace, safeRead, STORAGE_KEY } from "./storage";
import type { Workspace } from "./types";
type ContextValue = {
  data: Workspace;
  ready: boolean;
  storageError: string;
  setData: (updater: (previous: Workspace) => Workspace) => void;
  toggleBookmark: (id: string) => void;
};
const Context = createContext<ContextValue | null>(null);
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Workspace>(initialWorkspace);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    setData(safeRead());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageError("");
    } catch {
      setStorageError(
        "Browser storage is unavailable or full. Export your workspace before closing this page.",
      );
    }
    document.documentElement.classList.toggle("dark", data.theme === "dark");
  }, [data, ready]);
  const toggleBookmark = useCallback(
    (id: string) =>
      setData((p) => ({
        ...p,
        bookmarks: p.bookmarks.includes(id)
          ? p.bookmarks.filter((x) => x !== id)
          : [...p.bookmarks, id],
      })),
    [],
  );
  return (
    <Context.Provider
      value={{ data, ready, storageError, setData, toggleBookmark }}
    >
      {children}
    </Context.Provider>
  );
}
export function useWorkspace() {
  const context = useContext(Context);
  if (!context) throw Error("WorkspaceProvider not mounted.");
  return context;
}
