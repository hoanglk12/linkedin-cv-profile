'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

function applyThemeOverride(value: 'light' | 'dark' | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (value === 'light' || value === 'dark') {
    if (meta) meta.content = value;
    document.documentElement.dataset.theme = value;
  } else {
    if (meta) meta.content = 'light dark';
    delete document.documentElement.dataset.theme;
  }
}

export default function ThemeToggle() {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== 'color-scheme') return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        applyThemeOverride(event.newValue);
      } else {
        applyThemeOverride(null);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dataTheme = document.documentElement.dataset.theme;
    const currentMeta = meta?.content ?? 'light dark';
    const currentlyDark =
      dataTheme === 'dark' ||
      (dataTheme !== 'light' &&
        (currentMeta === 'dark' || (currentMeta !== 'light' && systemDark)));
    const target: 'light' | 'dark' = currentlyDark ? 'light' : 'dark';
    const matchesSystem = (target === 'dark') === systemDark;

    if (matchesSystem) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore storage errors (e.g. blocked site data)
      }
      applyThemeOverride(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore storage errors (e.g. blocked site data)
      }
      applyThemeOverride(target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="no-print inline-flex min-h-[var(--target-size)] cursor-pointer items-center gap-2 rounded-full border border-border bg-[var(--nav-bar-bg)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--fg-primary)] shadow-sm backdrop-blur-md transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] active:scale-97"
    >
      <span className="theme-icon-light items-center gap-1.5">
        <Sun className="size-4 shrink-0" aria-hidden="true" />
        <span>
          <span className="visually-hidden">Switch to </span>Light
          <span className="visually-hidden"> theme</span>
        </span>
      </span>
      <span className="theme-icon-dark items-center gap-1.5">
        <Moon className="size-4 shrink-0" aria-hidden="true" />
        <span>
          <span className="visually-hidden">Switch to </span>Dark
          <span className="visually-hidden"> theme</span>
        </span>
      </span>
    </button>
  );
}
