import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

/**
 * After a new version of the site goes out, a tab opened on the old one asks for page files
 * that no longer exist ("Failed to fetch dynamically imported module"). A reload gets the
 * new version, so do that once instead of showing an error.
 */
const STALE = /dynamically imported module|Importing a module script failed|error loading dynamically imported module/i;
const RELOAD_KEY = "cbl-stale-reload";

function reloadIfStale(error: unknown): boolean {
  if (typeof window === "undefined" || !STALE.test(errorMessage(error))) return false;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < 30_000) return false; // already tried: show the message
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  if (reloadIfStale(error)) return null;
  return (
    <main
      className={
        "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center " +
        "bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50"
      }
    >
      <span className="text-red-500" aria-hidden="true">
        <TriangleAlert className="size-10" strokeWidth={2} />
      </span>
      <h1 className="text-lg font-semibold">Something went wrong</h1>
      <p className="max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400">
        {errorMessage(error)}
      </p>
    </main>
  );
}
