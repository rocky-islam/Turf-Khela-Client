'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Icon from './Icon';

const MENUS = {
  player: [['/dashboard', 'Overview', 'home'], ['/dashboard/bookings', 'My bookings', 'calendar']],
  owner: [
    ['/dashboard', 'Overview', 'home'], ['/dashboard/turfs', 'My turfs', 'field'],
    ['/dashboard/bookings', 'Bookings', 'calendar'],
  ],
  admin: [
    ['/dashboard', 'Overview', 'home'], ['/dashboard/users', 'Users', 'users'],
    ['/dashboard/bookings', 'Bookings', 'calendar'], ['/dashboard/payments', 'Payments', 'card'],
  ],
};

// A column at the side on wide screens, a scrolling row on phones
export default function DashboardMenu() {
  const { user } = useAuth();
  const pathname = usePathname();
  return (
    <aside className="min-w-0 rounded-2xl bg-ink p-3 text-white lg:sticky lg:top-6 lg:p-5">
      <div className="hidden border-b border-white/15 px-2 pb-5 lg:block">
        <p className="text-lg font-semibold wrap-anywhere">{user.name}</p>
        <p className="text-sm wrap-anywhere text-white/75">{user.email}</p>
      </div>
      <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:mt-4 lg:flex-col">
        {MENUS[user.role].map(([href, label, icon]) => {
          const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href} href={href} aria-current={isActive ? 'page' : undefined}
              className="flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-3 font-medium -outline-offset-3 hover:bg-white/10 aria-[current=page]:bg-lime aria-[current=page]:text-ink"
            >
              <Icon name={icon} className="size-5 max-sm:hidden" />{label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
