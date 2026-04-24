import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pagani Zonda R | Art of Engineering',
  description: 'A scrolling experience showcasing the Pagani Zonda R.',
  openGraph: {
    title: 'Pagani Zonda R',
    description: 'Experience the art of engineering.',
    images: ['/images/zonda-preview.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="font-sans antialiased bg-[var(--pagani-black)] text-white selection:bg-[var(--pagani-gold)] selection:text-black">
        {children}
      </body>
    </html>
  );
}
