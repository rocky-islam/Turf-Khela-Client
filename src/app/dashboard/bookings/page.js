'use client';

import { useState } from 'react';
import Link from 'next/link';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import BookingCard from '@/components/BookingCard';
import Pagination from '@/components/Pagination';
import { Empty, ErrorBox, Loading } from '@/components/States';
import { STATUS_LABELS } from '@/components/StatusBadge';

const TITLES = { player: 'My bookings', owner: 'Bookings for my turfs', admin: 'All bookings' };

export default function BookingsPage() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['bookings', 'list', status, page],
    queryFn: () => api(`/bookings?page=${page}${status && `&status=${status}`}`),
    placeholderData: keepPreviousData,
  });

  return (
    <>
      <h1 className="mb-6 text-3xl sm:text-4xl">{TITLES[user.role]}</h1>
      <div role="group" aria-label="Show" className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[['', 'All'], ...Object.entries(STATUS_LABELS)].map(([value, label]) => (
          <button
            key={value} type="button" aria-pressed={status === value}
            onClick={() => { setStatus(value); setPage(1); }}
            className="min-h-11 shrink-0 rounded-full border border-line bg-white px-4 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>
      {isPending && <Loading label="Loading bookings" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data?.bookings.length === 0 && (
        <Empty title={status ? 'No bookings with this status' : 'No bookings yet'}>
          {user.role === 'player' ? (
            <Link href="/turfs" className="btn-primary mt-4">Find a turf</Link>
          ) : (
            'New bookings will show up here.'
          )}
        </Empty>
      )}
      {data && (
        <>
          <ul className="card divide-y divide-line px-4 sm:px-6 empty:hidden">
            {data.bookings.map((booking) => <BookingCard key={booking._id} booking={booking} role={user.role} />)}
          </ul>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </>
  );
}
