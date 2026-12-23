import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Lincoln Pham - Professional CV",
  description:
    "Senior Quality Assurance Engineer specializing in software testing, automation, and quality assurance. View my professional CV and portfolio.",
  keywords: [
    "Quality Assurance Engineer",
    "Software Testing",
    "Automation",
    "Selenium",
    "Playwright",
  ],
  authors: [{ name: "Lincoln Pham" }],
  openGraph: {
    title: "Lincoln Pham - Professional CV",
    description: "Senior Quality Assurance Engineer with 7+ years of experience",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;document.documentElement.dataset.theme=s;}}catch(e){}`,
          }}
        />
        <meta name="text-scale" content="scale" />
        <style
          dangerouslySetInnerHTML={{
            __html: `.scrollspy-nav{scroll-target-group:auto;}.scrollspy-link:is(:target-current){color:var(--fg-heading);}.scrollspy-link:is(:target-current) .scrollspy-indicator{inline-size:4rem;background-color:var(--line-active);}.mobile-nav-link:is(:target-current){color:var(--accent-text);background-color:var(--accent-bg);border-color:var(--accent-border);}@media (forced-colors:active){.scrollspy-link:is(:target-current) .scrollspy-indicator{background-color:Highlight;block-size:2px;}.mobile-nav-link:is(:target-current){border-color:Highlight;}}`,
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
