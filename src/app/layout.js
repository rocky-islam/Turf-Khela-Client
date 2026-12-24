import { Anek_Bangla } from 'next/font/google';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

// One font family for everything. It was drawn for Bangla and Latin, so it has a real ৳ sign.
const anek = Anek_Bangla({ variable: '--font-anek', subsets: ['latin', 'bengali'] });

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
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
