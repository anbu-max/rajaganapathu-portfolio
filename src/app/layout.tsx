import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rajaganapathy.vercel.app'),
  title: 'Rajaganapathy | Tamil Writer & Director',
  description:
    'Portfolio of Tamil filmmaker Rajaganapathy. Director of Soorai (2025, shot in reverse order in 24 hours), Salaiyora Siruvan, and Associate Director on Jannalkaaran.',
  openGraph: {
    type: 'website',
    title: 'Rajaganapathy — Tamil Filmmaker & Director',
    description:
      'Tamil filmmaker & visual storyteller. Director of Soorai (33,237+ YT views, 555K+ IG likes, Top 15 SAF Film Academy VR Chennai).',
    images: ['./og-soorai.webp']
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f7f7f4'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%230A0A0C'/><text x='16' y='22' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='18' fill='%23F2D024'>R</text></svg>"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Noto+Serif+Tamil:wght@600;700;800&family=Noto+Serif:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
