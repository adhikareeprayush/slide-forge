import { Space_Grotesk, Inter, JetBrains_Mono, DM_Sans, Fraunces } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

const slideBody = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-slide-body',
});

const slideDisplay = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-slide-display',
});

export const metadata: Metadata = {
  title: 'SlideForge — AI presentations, built in the open',
  description:
    'SlideForge turns a brief into a deck — outline, copy, and images stream in while you watch, then refine every slot in a real editor. Open-source, NVIDIA NIM, extensible layouts.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} ${slideBody.variable} ${slideDisplay.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
