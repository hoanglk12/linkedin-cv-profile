'use client';

import { useEffect, useRef } from 'react';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
] as const;

interface ScrollspyNavProps {
  variant: 'desktop' | 'mobile';
}

export default function ScrollspyNav({ variant }: ScrollspyNavProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const links = Array.from(navEl.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    if (links.length === 0) return;

    const applyActive = (activeId: string | null, setVisualFallback: boolean) => {
      for (const link of links) {
        const isActive = activeId !== null && link.getAttribute('href') === `#${activeId}`;
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }

        if (setVisualFallback) {
          if (isActive) {
            link.setAttribute('data-active', 'true');
          } else {
            link.removeAttribute('data-active');
          }
        }
      }
    };

    const supportsNative =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsNative) {
      const syncFromNative = () => {
        try {
          const current = navEl.querySelector<HTMLAnchorElement>('a:target-current');
          const id = current?.getAttribute('href')?.slice(1) ?? NAV_ITEMS[0].id;
          applyActive(id, false);
        } catch {
          applyActive(NAV_ITEMS[0].id, false);
        }
      };

      syncFromNative();
      document.addEventListener('scrollend', syncFromNative, { passive: true });
      window.addEventListener('hashchange', syncFromNative);

      return () => {
        document.removeEventListener('scrollend', syncFromNative);
        window.removeEventListener('hashchange', syncFromNative);
      };
    }

    // Fallback for browsers without scroll-target-group / :target-current (Firefox, Safari)
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const isScrolledToBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    const lastId = NAV_ITEMS[NAV_ITEMS.length - 1].id;
    applyActive(isScrolledToBottom() ? lastId : NAV_ITEMS[0].id, true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolledToBottom()) {
          applyActive(lastId, true);
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          applyActive(visible[0].target.id, true);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    const handleBottomCheck = () => {
      if (isScrolledToBottom()) {
        applyActive(lastId, true);
      }
    };

    const hasScrollend = 'onscrollend' in window;
    let rafId = 0;

    const handleScrollFallback = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        handleBottomCheck();
      });
    };

    if (hasScrollend) {
      document.addEventListener('scrollend', handleBottomCheck, { passive: true });
    } else {
      window.addEventListener('scroll', handleScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (hasScrollend) {
        document.removeEventListener('scrollend', handleBottomCheck);
      } else {
        window.removeEventListener('scroll', handleScrollFallback);
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
        }
      }
    };
  }, []);

  if (variant === 'mobile') {
    return (
      <nav
        ref={navRef}
        aria-label="Primary"
        className="no-print sticky top-0 z-30 -mx-6 mb-8 border-b border-border/70 bg-[var(--nav-bar-bg)] px-6 py-2 backdrop-blur-md sm:-mx-12 sm:px-12 lg:hidden"
        style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top, 0px))' }}
      >
        <ul role="list" className="scrollspy-nav flex flex-wrap items-center gap-1.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="mobile-nav-link inline-flex min-h-[var(--target-size)] items-center rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="no-print mt-12 hidden lg:mt-16 lg:block"
    >
      <ul role="list" className="scrollspy-nav space-y-2">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="scrollspy-link flex min-h-[var(--target-size)] items-center gap-4 py-1.5"
            >
              <span className="scrollspy-indicator" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest">
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
