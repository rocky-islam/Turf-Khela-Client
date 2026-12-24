import Link from 'next/link';
import { Anek_Bangla } from 'next/font/google';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import './globals.css';

// One font family for everything. It was drawn for Bangla and Latin, so it has a real ৳ sign.
const anek = Anek_Bangla({ variable: '--font-anek', subsets: ['latin', 'bengali'], axes: ['wdth'] });

export const metadata = {
  title: { default: 'TurfKhela: book a turf by the hour', template: '%s | TurfKhela' },
  description: 'Find a football, cricket or badminton turf, see the free hours and book online.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anek.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-ink text-white">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-6">
              <p className="mr-auto">TurfKhela. All times are in Bangladesh time.</p>
              <Link href="/turfs" className="py-2 underline underline-offset-4">Turfs</Link>
              <Link href="/privacy" className="py-2 underline underline-offset-4">Privacy policy</Link>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
