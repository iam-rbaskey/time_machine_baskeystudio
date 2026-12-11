"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/src/components/Icons";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "tm-theme";
const THEME_EVENT = "tm-theme-change";

function readActiveTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) {
      return;
    }
    const next: ThemeMode =
      event.newValue === "dark" ||
      (event.newValue !== "light" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
        ? "dark"
        : "light";
    applyThemeToDOM(next, false);
    onStoreChange();
  };

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleMediaChange = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return;
      }
    } catch {
      // Ignore storage access errors cleanly
    }
    applyThemeToDOM(mediaQuery.matches ? "dark" : "light", false);
    onStoreChange();
  };

  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);
  mediaQuery.addEventListener("change", handleMediaChange);

  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
    mediaQuery.removeEventListener("change", handleMediaChange);
  };
}

function applyThemeToDOM(next: ThemeMode, persist: boolean) {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private browsing contexts may disallow localStorage
    }
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

function getServerSnapshot(): null {
  return null;
}

interface ThemeToggleProps {
  variant?: "segmented" | "compact";
  className?: string;
}

export function ThemeToggle({
  variant = "segmented",
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore<ThemeMode | null>(
    subscribeTheme,
    readActiveTheme,
    getServerSnapshot,
  );

  if (variant === "compact") {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    const ariaLabel =
      theme === null
        ? "Toggle color theme"
        : theme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme";

    return (
      <button
        type="button"
        onClick={() => applyThemeToDOM(nextTheme, true)}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink-primary transition-colors hover:bg-well ${className}`}
      >
        <MoonIcon className="tm-only-light h-[15px] w-[15px]" />
        <SunIcon className="tm-only-dark h-[15px] w-[15px]" />
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex shrink-0 items-center rounded-full border border-hairline bg-surface p-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => applyThemeToDOM("light", true)}
        aria-label="Light theme"
        aria-pressed={theme === null ? undefined : theme === "light"}
        title="Light theme"
        className="tm-theme-btn-light flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink-primary"
      >
        <SunIcon className="h-[14px] w-[14px]" />
      </button>
      <button
        type="button"
        onClick={() => applyThemeToDOM("dark", true)}
        aria-label="Dark theme"
        aria-pressed={theme === null ? undefined : theme === "dark"}
        title="Dark theme"
        className="tm-theme-btn-dark flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink-primary"
      >
        <MoonIcon className="h-[14px] w-[14px]" />
      </button>
    </div>
  );
}
