'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { addDays, firstBookableDate, todayInDhaka } from '@/lib/format';
import TurfGrid from './TurfGrid';
import { Empty, ErrorBox, Loading } from './States';

// The home page turfs with their free hours, for today or tomorrow
export default function HomeTurfs() {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turfs', 'home'],
    queryFn: () => api('/turfs?limit=8'),
  });

  if (isPending) return <Loading label="Loading turfs" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  if (data.turfs.length === 0) return <Empty title="No turfs yet">Own a turf? Sign up and list it first.</Empty>;
  return <Turfs turfs={data.turfs} />;
}

function Turfs({ turfs }) {
  const [date, setDate] = useState(firstBookableDate);
  const today = todayInDhaka();

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2>Turfs you can book tonight or tomorrow</h2>
          <p className="mt-2 text-lg text-muted">These hours are free right now. Tap one to book it.</p>
        </div>
        <div className="flex rounded-lg border border-line p-1">
          {[[today, 'Today'], [addDays(today, 1), 'Tomorrow']].map(([value, label]) => (
            <button
              key={value} type="button" aria-pressed={date === value} onClick={() => setDate(value)}
              className="min-h-11 rounded-md px-5 font-semibold hover:bg-mist aria-pressed:bg-ink aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* Phones show four turfs here, so the rest of the page is not too far down */}
      <div className="max-sm:[&_li:nth-child(n+5)]:hidden">
        <TurfGrid turfs={turfs} date={date} />
      </div>
      <div className="mt-10 text-center"><Link href="/turfs" className="btn-outline">See all turfs</Link></div>
    </>
  );
}
