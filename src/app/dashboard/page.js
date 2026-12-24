'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import { ErrorBox, Loading } from '@/components/States';

const TITLES = { player: 'Player dashboard', owner: 'Owner dashboard', admin: 'Admin dashboard' };

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['stats'], queryFn: () => api('/stats') });

  if (isPending) return <Loading label="Loading your numbers" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;

  const highest = Math.max(1, ...data.byStatus.map((item) => item.count));
  return (
    <>
      <h1 className="page-title">{TITLES[user.role]}</h1>
      <p className="mt-2 text-muted">Logged in as {user.name}</p>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/20 xl:grid-cols-4">
        {data.cards.map((card) => (
          <div key={card.label} className="flex flex-col-reverse justify-end bg-ink p-4 text-white sm:p-5">
            <dt className="mt-1 text-white/75">{card.label}</dt>
            <dd className="narrow text-4xl tabular-nums sm:text-5xl">
              {card.isMoney ? money(card.value) : card.value}
            </dd>
          </div>
        ))}
      </dl>
      <section className="mt-10">
        <h2 className="text-3xl">Bookings by status</h2>
        <ul className="mt-4 space-y-3">
          {data.byStatus.map((item) => (
            <li key={item.status} className="grid grid-cols-[90px_1fr_32px] items-center gap-3">
              <span>{item.status}</span>
              <span className="h-7 rounded-sm bg-chalk">
                <span className="block h-full rounded-sm bg-pitch" style={{ width: `${(item.count / highest) * 100}%` }} />
              </span>
              <span className="text-right font-semibold tabular-nums">{item.count}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
