import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'USM Software Engineering Intern Portfolio',
  description:
    'Software Engineering undergraduate at Universiti Sains Malaysia (USM) targeting Software Development, QA & Testing, and UI/UX internships.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
