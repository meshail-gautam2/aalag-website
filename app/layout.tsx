import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';

import ChatAgent from '@/components/ChatAgent';
import Cursor from '@/components/Cursor';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import RevealOnScroll from '@/components/RevealOnScroll';
import { SITE } from '@/lib/site';

import './globals.css';

/**
 * One family for everything. Archivo is variable in weight and width, so hierarchy comes from
 * weight and from the width axis (figures and the wordmark open up) rather than from a second
 * typeface.
 */
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} (AALAG) — Online Training & EdTech Platform`,
    template: `%s — ${SITE.name}`,
  },
  description:
    'Practical, career-focused online training in HR, data, analytics and digital skills — for students, working professionals, job seekers and career aspirants.',
  keywords: [
    'online training',
    'upskilling',
    'HR generalist course',
    'Power BI training',
    'Advanced Excel course',
    'MS Office training',
    'AALAG',
    'All About Learn And Grow',
  ],
  openGraph: {
    title: `${SITE.name} (AALAG) — ${SITE.tagline}`,
    description:
      'Practical, career-focused online training in HR, data, analytics and digital skills.',
    siteName: SITE.name,
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#13212D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Marks the page as scripted before first paint. Scroll reveals only hide content
            under html.js, so a visitor without JavaScript sees everything. If the app bundle
            never starts (blocked or failed), the flag is removed after 2.5s so nothing stays
            hidden. RevealOnScroll sets window.__aalagReveal when it is running. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__aalagReveal)d.classList.remove('js')},2500)",
          }}
        />
      </head>
      <body>
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-pill focus:bg-brand-dark focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatAgent />
        <RevealOnScroll />
        <Cursor />
      </body>
    </html>
  );
}
