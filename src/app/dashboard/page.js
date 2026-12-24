'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { dateLabel, hasStarted, money, slotLabel } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import BookingCard from '@/components/BookingCard';
import { ErrorBox, Loading } from '@/components/States';
import { STATUS_LABELS } from '@/components/StatusBadge';

// The main button of each dashboard
const ACTIONS = {
  player: ['/turfs', 'Find a turf'],
  owner: ['/dashboard/turfs/new', 'Add a turf'],
  admin: ['/dashboard/users', 'Manage users'],
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [actionLink, actionLabel] = ACTIONS[user.role];
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['stats'], queryFn: () => api('/stats') });

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl wrap-anywhere sm:text-4xl">Hello, {user.name}</h1>
          <p className="mt-1 text-muted">This is your {user.role} dashboard.</p>
        </div>
        <Link href={actionLink} className="btn-primary">{actionLabel}</Link>
      </div>

      {user.role === 'player' && <NextGame />}
      {isPending && <Loading label="Loading your numbers" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data && <Stats cards={data.cards} />}

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        {user.role === 'owner' ? (
          <BookingList title="Waiting for your approval" query="status=Paid&limit=50" emptyText="Nothing to approve right now." />
        ) : (
          <BookingList title="Latest bookings" query="limit=5" emptyText="No bookings yet." />
        )}
        {data && <StatusChart byStatus={data.byStatus} />}
      </div>
    </>
  );
}

// Real totals from the database. The server decides which numbers each role gets.
function Stats({ cards }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="card flex flex-col-reverse justify-end p-4 sm:p-6">
          <dt className="mt-1 text-muted">{card.label}</dt>
          <dd className="text-3xl font-bold tabular-nums sm:text-4xl">{card.isMoney ? money(card.value) : card.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StatusChart({ byStatus }) {
  const highest = Math.max(1, ...byStatus.map((item) => item.count));
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-xl sm:text-2xl">Bookings by status</h2>
      <ul className="mt-5 space-y-4">
        {byStatus.map((item) => (
          <li key={item.status}>
            <p className="flex justify-between gap-3">
              <span>{STATUS_LABELS[item.status]}</span>
              <strong className="tabular-nums">{item.count}</strong>
            </p>
            <div className="mt-1.5 h-2 rounded-full bg-mist">
              <div className="h-full rounded-full bg-pitch" style={{ width: `${(item.count / highest) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BookingList({ title, query, emptyText }) {
  const { user } = useAuth();
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['bookings', 'overview', query],
    queryFn: () => api(`/bookings?${query}`),
  });
  return (
    <section className="card px-4 pt-5 sm:px-6 sm:pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2 className="text-xl sm:text-2xl">{title}</h2>
        <Link href="/dashboard/bookings" className="link">See all</Link>
      </div>
      {isPending && <Loading label="Loading bookings" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data?.bookings.length === 0 && <p className="py-10 text-muted">{emptyText}</p>}
      <ul className="mt-2 divide-y divide-line">
        {data?.bookings.map((booking) => <BookingCard key={booking._id} booking={booking} role={user.role} />)}
      </ul>
    </section>
  );
}

// Player: the first approved game that has not started yet
function NextGame() {
  const { data } = useQuery({
    queryKey: ['bookings', 'overview', 'approved'],
    queryFn: () => api('/bookings?status=Approved&limit=50'),
  });
  const next = data?.bookings
    .filter((booking) => !hasStarted(booking))
    .sort((a, b) => a.date.localeCompare(b.date) || a.hour - b.hour)[0];
  if (!next) return null;
  return (
    <section className="mb-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-ink p-5 text-white sm:p-7">
      <div>
        <h2 className="text-lg font-semibold text-lime sm:text-lg">Your next game</h2>
        <p className="mt-1 text-2xl font-bold sm:text-3xl">{dateLabel(next.date)}, {slotLabel(next.hour)}</p>
        <p className="mt-1 text-white/80">{next.turfName}</p>
      </div>
      <Link href={`/turfs/${next.turf}`} className="btn-light">See the turf</Link>
    </section>
  );
}
