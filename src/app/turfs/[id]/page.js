'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { hourLabel } from '@/lib/format';
import BookingPanel from '@/components/BookingPanel';
import Icon from '@/components/Icon';
import MoreTurfs from '@/components/MoreTurfs';
import TurfPhoto from '@/components/TurfPhoto';
import { Empty, ErrorBox, Loading } from '@/components/States';

const RULES = [
  'Your hour is held for 35 minutes while you pay.',
  'The owner approves every booking. If they decline, you get the full amount back.',
  'You can change or cancel until the owner approves.',
];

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
    <>
      <section className="relative isolate flex min-h-64 items-end overflow-hidden bg-ink text-white sm:min-h-80">
        <TurfPhoto turf={turf} sizes="100vw" className="-z-20" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
        <div className="wrap py-7">
          <Link href="/turfs" className="inline-flex min-h-11 items-center underline underline-offset-4">All turfs</Link>
          <h1 className="wrap-anywhere">{turf.name}</h1>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-lg">
            <li className="flex items-center gap-2"><Icon name="field" />{turf.sport}</li>
            <li className="flex items-center gap-2"><Icon name="pin" />{turf.address}, {turf.city}</li>
            <li className="flex items-center gap-2"><Icon name="clock" />{hourLabel(turf.openHour)} to {hourLabel(turf.closeHour)}</li>
          </ul>
        </div>
      </section>

      <div className="wrap pt-8 lg:pt-10">
        <Suspense fallback={<Loading />}>
          <BookingPanel turf={turf} />
        </Suspense>
      </div>

      <div className="wrap grid gap-10 py-14 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">About this turf</h2>
          <p className="mt-3 max-w-prose text-lg whitespace-pre-line wrap-anywhere text-muted">{turf.description}</p>
          <p className="mt-3 text-muted">Run by {turf.owner?.name}</p>
          {!turf.image && <p className="mt-3 text-sm text-muted">The photo shows the sport, not this turf.</p>}
        </section>
        <section>
          <h2 className="text-2xl sm:text-3xl">Before you book</h2>
          <ul className="mt-4 space-y-3 text-lg text-muted">
            {RULES.map((rule) => (
              <li key={rule} className="flex gap-3"><Icon name="check" className="mt-1 size-5 text-pitch" />{rule}</li>
            ))}
          </ul>
          <Link href="/refunds" className="link mt-4 inline-block py-2">Cancellation and refunds</Link>
        </section>
      </div>
      <MoreTurfs turf={turf} />
    </>
  );
}
