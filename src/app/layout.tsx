import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SamvaadaSabha (संवाद सभा) — Exploring the Truth Together',
  description:
    'A structured deliberative commons and canonical argument graph grounded in Nyaya Vada, Pramana, Purvapaksha, and Tarka.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
