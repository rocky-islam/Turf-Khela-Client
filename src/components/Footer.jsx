import Image from 'next/image';
import Link from 'next/link';

const COLUMNS = [
  ['Play', [['/turfs?sport=Football', 'Football turfs'], ['/turfs?sport=Cricket', 'Cricket turfs'], ['/turfs?sport=Badminton', 'Badminton courts'], ['/dashboard/bookings', 'My bookings']]],
  ['TurfKhela', [['/about', 'About us'], ['/how-it-works', 'How it works'], ['/register?role=owner', 'List your turf'], ['/help', 'Help and contact']]],
  ['Policies', [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use'], ['/refunds', 'Cancellation and refunds'], ['/photo-credits', 'Photo credits']]],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:py-20">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Image src="/logo.png" alt="TurfKhela, multi-sports arena" width={560} height={527} sizes="140px" className="h-auto w-32" />
          <p className="mt-5 max-w-sm text-white/80">
            Book football, cricket and badminton turfs in Bangladesh by the hour.
          </p>
        </div>
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="text-lg font-semibold">{title}</p>
            <ul className="mt-2">
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center text-white/80 underline-offset-4 hover:text-white hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-sm text-white/80">
          <p>© 2026 TurfKhela. A demo project, payments run in test mode.</p>
          <p>All times are in Bangladesh time.</p>
        </div>
      </div>
    </footer>
  );
}
