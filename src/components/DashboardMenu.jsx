'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const MENUS = {
  player: [['/dashboard', 'Overview'], ['/dashboard/bookings', 'Bookings']],
  owner: [['/dashboard', 'Overview'], ['/dashboard/turfs', 'My turfs'], ['/dashboard/bookings', 'Bookings']],
  admin: [
    ['/dashboard', 'Overview'], ['/dashboard/users', 'Users'],
    ['/dashboard/bookings', 'Bookings'], ['/dashboard/payments', 'Payments'],
  ],
};

export default function DashboardMenu() {
  const { user } = useAuth();
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="-mx-4 flex gap-5 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:gap-8 sm:px-0">
      {MENUS[user.role].map(([href, label]) => {
        const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href} href={href} aria-current={isActive ? 'page' : undefined}
            className="-mb-px flex min-h-12 shrink-0 items-center border-b-2 border-transparent text-muted hover:text-ink aria-[current=page]:border-pitch aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
