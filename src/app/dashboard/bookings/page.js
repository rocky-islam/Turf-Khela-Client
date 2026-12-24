'use client';

import { useState } from 'react';
import Link from 'next/link';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import BookingCard from '@/components/BookingCard';
import Pagination from '@/components/Pagination';
import { Empty, ErrorBox, Loading } from '@/components/States';

const TITLES = { player: 'My bookings', owner: 'Bookings for my turfs', admin: 'All bookings' };

export default function BookingsPage() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['bookings', page],
    queryFn: () => api(`/bookings?page=${page}`),
    placeholderData: keepPreviousData,
  });

  return (
    <>
      <h1 className="mb-4">{TITLES[user.role]}</h1>
      {isPending && <Loading label="Loading bookings" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data?.bookings.length === 0 && (
        <Empty title="No bookings yet">
          {user.role === 'player' ? (
            <Link href="/turfs" className="btn-primary mt-4">Find a turf</Link>
          ) : (
            'New bookings will show up here.'
          )}
        </Empty>
      )}
      {data && (
        <>
          <ul className="divide-y divide-line border-y border-line empty:hidden">
            {data.bookings.map((booking) => <BookingCard key={booking._id} booking={booking} role={user.role} />)}
          </ul>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </>
  );
}
