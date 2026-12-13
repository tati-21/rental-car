import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Header/Header';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rental-car-sand-nine.vercel.app'),
  title: { default: 'RentalCar', template: '%s | RentalCar' },
  description: 'Reliable and budget-friendly rentals for any journey',
  openGraph: {
    title: 'RentalCar',
    description: 'Reliable and budget-friendly rentals for any journey',
    url: '/',
    siteName: 'RentalCar',
    images: [
      {
        url: '/images/open-graph.jpg',
        width: 1200,
        height: 630,
        alt: 'RentalCar',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RentalCar',
    description: 'Reliable and budget-friendly rentals for any journey',
    images: ['/images/open-graph.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        <TanStackProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="top-right" />
        </TanStackProvider>
      </body>
    </html>
  );
}
