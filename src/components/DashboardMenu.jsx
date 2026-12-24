'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const MENUS = {
  player: [['/dashboard', 'Overview'], ['/dashboard/bookings', 'My bookings']],
  owner: [['/dashboard', 'Overview'], ['/dashboard/turfs', 'My turfs'], ['/dashboard/bookings', 'Booking requests']],
  admin: [
    ['/dashboard', 'Overview'], ['/dashboard/users', 'Users'],
    ['/dashboard/bookings', 'All bookings'], ['/dashboard/payments', 'Payments'],
  ],
};

export default function DashboardMenu() {
  const { user } = useAuth();
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex flex-wrap gap-1 self-start md:flex-col">
      {MENUS[user.role].map(([href, label]) => {
        const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href} href={href} aria-current={isActive ? 'page' : undefined}
            className="flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-line/60 aria-[current=page]:bg-ink aria-[current=page]:text-white"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
