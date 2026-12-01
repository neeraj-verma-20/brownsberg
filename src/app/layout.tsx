import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#08090C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Brownsberg | Creative & Digital Content Solutions Company',
  description:
    'Brownsberg is a creative and digital content solutions company that helps organisations communicate ideas, build knowledge, engage audiences and create meaningful experiences.',
  keywords: [
    'creative and digital content solutions company',
    'custom eLearning development company',
    '2D and 3D animation and video production',
    'corporate graphic design and branding',
    'AI video production services',
    'gamified learning and interactive experiences',
    'corporate and NGO learning and communication solutions',
    'Brownsberg',
  ],
  authors: [{ name: 'BROWNSBERG' }],
  creator: 'BROWNSBERG',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://brownsberg.com',
    title: 'Brownsberg | Creative & Digital Content Solutions Company',
    description:
      'Creative storytelling, digital learning, animation, video production and innovative content experiences. Creating Experiences. Inspiring Change.',
    siteName: 'BROWNSBERG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brownsberg | Creative & Digital Content Solutions Company',
    description:
      'Creative storytelling, digital learning, animation, video production and innovative content experiences. Creating Experiences. Inspiring Change.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#08090C] text-[#F8FAFC] antialiased selection:bg-amber-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

