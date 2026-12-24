'use client';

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
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
      <div>
        <TurfImage turf={turf} className="h-56 w-full rounded-lg sm:h-80" />
        <h1 className="mt-6 text-5xl">{turf.name}</h1>
        <p className="mt-1 text-lg text-muted">{turf.address}, {turf.city}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4">
          {[
            ['Sport', turf.sport],
            ['Price', `${money(turf.pricePerHour)} per hour`],
            ['Open', `${hourLabel(turf.openHour)} to ${hourLabel(turf.closeHour)}`],
            ['Owner', turf.owner?.name],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-prose whitespace-pre-line">{turf.description}</p>
      </div>
      <BookingPanel turf={turf} />
    </div>
  );
}
