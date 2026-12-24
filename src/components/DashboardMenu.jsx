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
    <nav aria-label="Dashboard" className="-mx-4 flex gap-1 overflow-x-auto px-4 py-1 md:mx-0 md:flex-col md:self-start md:p-0">
      {MENUS[user.role].map(([href, label]) => {
        const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href} href={href} aria-current={isActive ? 'page' : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-md px-2.5 font-semibold hover:bg-chalk md:px-4 aria-[current=page]:bg-ink aria-[current=page]:text-white"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
