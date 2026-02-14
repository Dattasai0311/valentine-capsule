import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // This imports your dark theme/CSS

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My Valentine',
  description: 'A special message for you.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
