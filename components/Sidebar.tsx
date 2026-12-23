import Image from 'next/image';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollspyNav from '@/components/ScrollspyNav';
import profilePortrait from '@/public/Profile_Portrait.jpg';

const SOCIAL_LINKS = [
  { href: 'mailto:hoanglk12@gmail.com', label: 'Email', icon: Mail },
  {
    href: 'https://www.linkedin.com/in/hoang-lincoln-pham-71323612a/',
    label: 'LinkedIn Profile',
    icon: Linkedin,
  },
  { href: 'https://github.com/hoanglk12', label: 'GitHub Profile', icon: Github },
];

export default function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:-mx-3 lg:flex lg:max-h-dvh lg:min-h-dvh lg:w-1/2 lg:flex-col lg:justify-between lg:gap-8 lg:overflow-y-auto lg:overscroll-contain lg:px-3 lg:py-24">
      <div>
        <div className="mb-6">
          <div className="avatar-frame">
            <div className="relative size-28 overflow-hidden rounded-full sm:size-32">
              <Image
                src={profilePortrait}
                alt="Hoang (Lincoln) Pham"
                fill
                sizes="(min-width: 640px) 128px, 112px"
                quality={90}
                className="avatar-image"
                priority
                fetchPriority="high"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[var(--avatar-inner-ring)]"
              />
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--fg-heading)]">
          <a href="#about">Hoang (Lincoln) Pham</a>
        </h1>
        <p className="mt-3 text-lg font-medium text-[var(--fg-primary)]">
          Sr Quality Assurance Engineer
        </p>
        <p className="mt-4 max-w-xs leading-normal text-muted-foreground">
          I build confidence in software through rigorous manual and automation testing.
        </p>

        <ScrollspyNav variant="desktop" />
      </div>

      <div className="no-print mt-8 flex flex-wrap items-center gap-2 lg:mt-0">
        {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className="inline-flex size-9 min-h-[var(--target-size)] min-w-[var(--target-size)] items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:bg-[var(--surface-hover)] hover:text-[var(--accent-text)]"
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        ))}
        <Button
          nativeButton={false}
          variant="outline"
          className="ml-1 min-h-[var(--target-size)] border-[var(--accent-border)] bg-transparent px-3 text-[var(--accent-text)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-text)]"
          render={
            <a
              href="/cv.pdf"
              download="Lincoln-Pham-CV.pdf"
              aria-label="Download CV as PDF"
            />
          }
        >
          <Download className="size-4" aria-hidden="true" />
          Download CV
        </Button>
      </div>
    </header>
  );
}
