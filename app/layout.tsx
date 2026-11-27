import type { Metadata } from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PathPilot — Career Guidance for Students',
  description: 'An honest view of where your skills can take you, and what to study next.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#FAF7F2] text-[#1C1917] font-sans antialiased selection:bg-[#C2410C]/15 selection:text-[#1C1917]">
        <div className="flex flex-col min-h-screen">
          {/* Magazine Masthead */}
          <header className="border-b border-[#E7E0D5] bg-[#FAF7F2]">
            <div className="max-w-6xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between">
              <div className="flex items-baseline space-x-3">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#1C1917]">
                  PathPilot
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-[#78716C] hidden sm:inline">
                  Student Career Atlas
                </span>
              </div>

              <div className="text-xs text-[#78716C] font-mono">
                <span>Direct Guidance · Zero Noise</span>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-8 py-10 sm:py-14">
            {children}
          </main>

          {/* Editorial Footer */}
          <footer className="border-t border-[#E7E0D5] py-8 bg-[#FAF7F2]">
            <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-baseline justify-between text-xs text-[#78716C] gap-4">
              <p>PathPilot — Designed for students transitioning from coursework to practice.</p>
              <p className="font-mono text-[11px] text-[#A8A29E]">No trackers · No accounts · Stored in browser</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
