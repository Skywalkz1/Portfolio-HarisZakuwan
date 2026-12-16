import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono, Public_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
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
            {/* Subtle fixed refractive orbs behind Liquid Glass Mirror layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
              <div className="ambient-orb-primary absolute -top-32 left-1/4 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full" />
              <div className="ambient-orb-verified absolute top-1/3 right-0 h-[26rem] w-[26rem] translate-x-1/4 rounded-full" />
              <div className="ambient-orb-primary absolute bottom-0 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full opacity-75" />
            </div>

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
