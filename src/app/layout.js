import Link from 'next/link';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import './globals.css';

const barlow = Barlow({ variable: '--font-barlow', subsets: ['latin'], weight: ['400', '500', '600'] });
const barlowCondensed = Barlow_Condensed({
  variable: '--font-barlow-condensed', subsets: ['latin'], weight: ['400', '600', '700'],
});

export const metadata = {
  title: { default: 'TurfKhela: book a turf by the hour', template: '%s | TurfKhela' },
  description: 'Find a football, cricket or badminton turf, see the free hours and book online.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line px-4 py-6 text-center text-muted">
            TurfKhela. All times are in Bangladesh time.{' '}
            <Link href="/privacy" className="underline">Privacy policy</Link>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
