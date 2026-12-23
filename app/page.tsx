import Sidebar from '@/components/Sidebar';
import ScrollspyNav from '@/components/ScrollspyNav';
import ThemeToggle from '@/components/ThemeToggle';
import Introduction from '@/components/Introduction';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-[var(--fg-heading)]">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-screen-xl bg-background px-6 py-12 sm:px-12 sm:py-16 lg:px-24 lg:py-0">
      <div className="relative lg:flex lg:justify-between lg:gap-8">
        <div className="no-print absolute top-0 right-0 z-40 lg:fixed lg:top-6 lg:right-8">
          <ThemeToggle />
        </div>
        <Sidebar />
        <ScrollspyNav variant="mobile" />

        <main id="main-content" tabIndex={-1} className="pt-4 focus:outline-none lg:w-1/2 lg:py-24">
          <section
            id="about"
            tabIndex={-1}
            className="mb-20 scroll-mt-20 focus:outline-none lg:mb-24 lg:scroll-mt-24"
          >
            <SectionHeading>About</SectionHeading>
            <Introduction />
          </section>

          <section
            id="experience"
            tabIndex={-1}
            className="mb-20 scroll-mt-20 focus:outline-none lg:mb-24 lg:scroll-mt-24"
          >
            <SectionHeading>Experience</SectionHeading>
            <Experience />
          </section>

          <section
            id="projects"
            tabIndex={-1}
            className="mb-20 scroll-mt-20 focus:outline-none lg:mb-24 lg:scroll-mt-24"
          >
            <SectionHeading>Projects</SectionHeading>
            <Projects />
          </section>

          <section
            id="certifications"
            tabIndex={-1}
            className="mb-20 scroll-mt-20 focus:outline-none lg:mb-24 lg:scroll-mt-24"
          >
            <SectionHeading>Certifications</SectionHeading>
            <Certifications />
          </section>

          <footer className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Hoang (Lincoln) Pham. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}
