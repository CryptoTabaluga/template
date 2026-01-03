/**
 * Root layout for the Next.js application
 * Sets up MUI theme provider and global styles
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import ThemeProvider from '@/components/Theme/ThemeProvider';
import AppLayout from '@/components/Layout/AppLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Interview Template',
  description: 'Full-stack Next.js template for technical interviews',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <AppLayout>{children}</AppLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}

