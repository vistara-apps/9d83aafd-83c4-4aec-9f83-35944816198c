import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'ClaimSnap - AI Insurance Claims Organizer',
  description: 'Slash insurance claims processing time with AI-powered photo organization',
  openGraph: {
    title: 'ClaimSnap',
    description: 'AI-powered insurance claims photo organization',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
