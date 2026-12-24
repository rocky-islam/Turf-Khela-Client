'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { hourLabel } from '@/lib/format';
import BookingPanel from '@/components/BookingPanel';
import { Empty, ErrorBox, Loading } from '@/components/States';

export default function TurfDetailsPage() {
  const { id } = useParams();
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turf', id],
    queryFn: () => api(`/turfs/${id}`),
  });

  if (isPending) return <Loading label="Loading turf" />;
  // 400 = the id in the link is broken, 404 = the turf was deleted
  if (error?.status === 400 || error?.status === 404) {
    return (
      <Empty title="Turf not found">
        <p>It may have been removed.</p>
        <Link href="/turfs" className="btn-primary mt-4">See all turfs</Link>
      </Empty>
    );
  }
  if (error) return <ErrorBox error={error} onRetry={refetch} />;

  const { turf } = data;
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:py-12">
      <h1 className="wrap-anywhere">{turf.name}</h1>
      <p className="mt-1 mb-8 text-muted">
        {turf.sport} in {turf.address}, {turf.city}. Open {hourLabel(turf.openHour)} to {hourLabel(turf.closeHour)}.
      </p>
      <Suspense fallback={<Loading />}>
        <BookingPanel turf={turf} />
      </Suspense>
      <section className="mt-10 max-w-prose border-t border-line py-8">
        <h2>About this turf</h2>
        {/* Owners paste links from any website, so next/image (which needs a fixed list of sites) does not fit */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {turf.image && <img src={turf.image} alt={turf.name} loading="lazy" className="mt-4 max-h-96 w-full rounded-lg object-cover" />}
        <p className="mt-3 whitespace-pre-line wrap-anywhere">{turf.description}</p>
        <p className="mt-3 text-muted">Run by {turf.owner?.name}</p>
      </section>
    </div>
  );
}
