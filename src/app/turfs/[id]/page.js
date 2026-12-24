'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { hourLabel, money } from '@/lib/format';
import BookingPanel from '@/components/BookingPanel';
import TurfImage from '@/components/TurfImage';
import { ErrorBox, Loading } from '@/components/States';

export default function TurfDetailsPage() {
  const { id } = useParams();
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turf', id],
    queryFn: () => api(`/turfs/${id}`),
  });

  if (isPending) return <Loading label="Loading turf" />;
  if (error) return <div className="mx-auto max-w-xl px-4 py-16"><ErrorBox error={error} onRetry={refetch} /></div>;

  const { turf } = data;
  const facts = [
    ['Sport', turf.sport],
    ['Open', `${hourLabel(turf.openHour)} to ${hourLabel(turf.closeHour)}`],
    ['Price per hour', money(turf.pricePerHour)],
    ['Owner', turf.owner?.name],
  ];
  return (
    <>
      <TurfImage turf={turf} className="h-44 w-full sm:h-72" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 lg:grid-cols-[1fr_30rem] lg:gap-12">
        <div>
          {/* The name sits on the edge of the picture, like a sign at the gate */}
          <div className="relative -mt-12 w-fit rounded-lg bg-ink px-5 py-4 text-white sm:px-7 sm:py-6">
            <h1 className="text-4xl sm:text-6xl">{turf.name}</h1>
            <p className="mt-2 text-lg">{turf.address}, {turf.city}</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="narrow mt-1 text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-prose whitespace-pre-line text-lg">{turf.description}</p>
        </div>
        <div className="lg:pt-8">
          <Suspense fallback={<Loading />}>
            <BookingPanel turf={turf} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
