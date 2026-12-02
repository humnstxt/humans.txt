// Next.js (App Router): add the humans.txt link to every page's <head>.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  // Renders <link rel="author" href="/humans.txt">
  authors: [{ url: '/humans.txt' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
