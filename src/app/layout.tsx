import type { Metadata } from 'next';
import { DM_Mono, Inter, Playfair_Display, Source_Serif_4 } from 'next/font/google';
import './globals.css';

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
});

export const metadata: Metadata = {
  title: 'PDF Report Builder — Industrial Vibration Analysis Tool',
  description:
    'Split-screen single-page application facilitating structured predictive maintenance data entries linked to live print-ready document rendering outputs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmMono.variable} ${inter.variable} ${playfair.variable} ${sourceSerif.variable}`}
    >
      <body className="font-sans bg-slate-100 text-slate-900 select-none">
        {children}
      </body>
    </html>
  );
}
