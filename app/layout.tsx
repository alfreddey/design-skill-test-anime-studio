import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'STUDIO KAISEI — Anime Production & Film Atelier',
  description: 'Official atelier landing page of Studio Kaisei (スタジオ回星). Hand-crafted key animation, cinematic compositing, feature films, and production archives from Tokyo, Japan.',
  openGraph: {
    title: 'STUDIO KAISEI — Anime Production & Film Atelier',
    description: 'Official atelier landing page of Studio Kaisei (スタジオ回星). Hand-crafted key animation, cinematic compositing, feature films, and production archives from Tokyo, Japan.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STUDIO KAISEI — Anime Production & Film Atelier',
    description: 'Official atelier landing page of Studio Kaisei (スタジオ回星). Hand-crafted key animation, cinematic compositing, feature films, and production archives from Tokyo, Japan.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#080a0f] text-[#f2efe9] antialiased selection:bg-[#ff4655] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
