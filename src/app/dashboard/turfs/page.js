'use client';

import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import PrivateRoute from '@/components/PrivateRoute';
import { Empty, ErrorBox, FormError, Loading } from '@/components/States';

function MyTurfs() {
  const queryClient = useQueryClient();
  const { data, isPending, error, refetch } = useQuery({ queryKey: ['my-turfs'], queryFn: () => api('/turfs/mine') });
  const remove = useMutation({
    mutationFn: (id) => api(`/turfs/${id}`, { method: 'DELETE' }),
    onSuccess: () => queryClient.invalidateQueries(),
  });

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl sm:text-4xl">My turfs</h1>
        <Link href="/dashboard/turfs/new" className="btn-primary">Add turf</Link>
      </div>
      <FormError error={remove.error} />
      {isPending && <Loading label="Loading turfs" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data?.turfs.length === 0 && <Empty title="No turfs yet">Add your first turf to start getting bookings.</Empty>}
      <ul className="card divide-y divide-line px-4 sm:px-6 empty:hidden">
        {data?.turfs.map((turf) => (
          <li key={turf._id} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-4">
            <div className="mr-auto min-w-0">
              <Link href={`/turfs/${turf._id}`} className="text-lg font-semibold wrap-anywhere hover:text-pitch">{turf.name}</Link>
              <p className="text-muted">{turf.sport}, {turf.city}, {money(turf.pricePerHour)} per hour</p>
            </div>
            <div className="flex gap-5">
              <Link href={`/dashboard/turfs/${turf._id}/edit`} className="btn-quiet" aria-label={`Edit ${turf.name}`}>Edit</Link>
              <button
                type="button" className="btn-quiet" disabled={remove.isPending} aria-label={`Delete ${turf.name}`}
                onClick={() => window.confirm(`Delete ${turf.name}?`) && remove.mutate(turf._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MyTurfsPage() {
  return <PrivateRoute roles={['owner']}><MyTurfs /></PrivateRoute>;
}
