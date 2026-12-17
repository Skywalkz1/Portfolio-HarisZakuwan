import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono, Public_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { AmbientAtmosphere } from '@/components/motion/AmbientAtmosphere';
import { CursorTrail } from '@/components/motion/CursorTrail';
import { getProfile } from '@/lib/content';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-archivo',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-public-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Haris Zakuwan | USM Software Engineering Intern Portfolio',
  description:
    'Software Engineering undergraduate at Universiti Sains Malaysia (USM) targeting Software Development, QA & Testing, and UI/UX internships (15 Feb – 1 Aug 2027).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = getProfile();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="root relative flex min-h-screen flex-col overflow-x-clip bg-canvas text-ink">
            <AmbientAtmosphere />
            <CursorTrail />

            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-accent-fill focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <SiteHeader profile={profile} />
            <main
              id="main-content"
              className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16"
            >
              {children}
            </main>
            <SiteFooter profile={profile} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
