'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { hasStarted, money } from '@/lib/format';
import { useAuth } from '@/hooks/useAuth';
import BookingCard from '@/components/BookingCard';
import { ErrorBox, Loading } from '@/components/States';

const TITLES = { player: 'Player dashboard', owner: 'Owner dashboard', admin: 'Admin dashboard' };

export default function DashboardPage() {
  const { user } = useAuth();
  return (
    <>
      <h1>{TITLES[user.role]}</h1>
      <Stats />
      {user.role === 'player' && <NextGame />}
      {user.role === 'owner' && <Requests />}
      {user.role === 'admin' && <LatestBookings />}
    </>
  );
}

// Real totals from the database. The server decides which numbers each role gets.
function Stats() {
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['stats'], queryFn: () => api('/stats') });
  if (isPending) return <Loading label="Loading your numbers" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {data.cards.map((card) => (
        <div key={card.label} className="flex flex-col-reverse justify-end">
          <dt className="text-muted">{card.label}</dt>
          <dd className="text-2xl font-semibold tabular-nums">{card.isMoney ? money(card.value) : card.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function useBookings(status) {
  return useQuery({
    queryKey: ['bookings', 'status', status],
    queryFn: () => api(`/bookings?status=${status}&limit=50`),
  });
}

// Player: the first approved game that has not started yet
function NextGame() {
  const { data, isPending, error, refetch } = useBookings('Approved');
  if (isPending) return <Loading label="Loading your next game" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;

  const [next] = data.bookings
    .filter((booking) => !hasStarted(booking))
    .sort((a, b) => a.date.localeCompare(b.date) || a.hour - b.hour);
  return (
    <section className="mt-12">
      <h2 className="mb-3">Your next game</h2>
      {next ? (
        <ul className="border-y border-line"><BookingCard booking={next} role="player" /></ul>
      ) : (
        <p className="text-muted">
          No approved games yet. <Link href="/turfs" className="text-ink underline underline-offset-4 hover:text-pitch">Find a turf</Link>
        </p>
      )}
    </section>
  );
}

// Owner: paid bookings that need a yes or no
function Requests() {
  const { data, isPending, error, refetch } = useBookings('Paid');
  if (isPending) return <Loading label="Loading requests" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <section className="mt-12">
      <h2 className="mb-3">Waiting for your approval</h2>
      {data.bookings.length === 0 ? (
        <p className="text-muted">Nothing to approve right now.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {data.bookings.map((booking) => <BookingCard key={booking._id} booking={booking} role="owner" />)}
        </ul>
      )}
    </section>
  );
}

// Admin: what happened most recently on the whole site
function LatestBookings() {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['bookings', 'latest'],
    queryFn: () => api('/bookings?limit=5'),
  });
  if (isPending) return <Loading label="Loading bookings" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <section className="mt-12">
      <h2 className="mb-3">Latest bookings</h2>
      {data.bookings.length === 0 ? (
        <p className="text-muted">No bookings yet.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {data.bookings.map((booking) => <BookingCard key={booking._id} booking={booking} role="admin" />)}
        </ul>
      )}
    </section>
  );
}
