'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQueries, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { addDays, hourLabel, hourNowInDhaka, slotLabel, todayInDhaka } from '@/lib/format';
import { Loading } from './States';

const EVENING = [16, 17, 18, 19, 20, 21, 22, 23]; // 4 PM to midnight, when most teams play

// The home page board: the real free hours of a few turfs. A click opens that turf with the hour chosen.
export default function TonightBoard() {
  const { data, isPending, error } = useQuery({
    queryKey: ['turfs', 'board'],
    queryFn: () => api('/turfs?limit=4'),
  });

  return (
    <section aria-label="Free hours this evening" className="min-h-96 rounded-lg bg-ink p-4 text-white sm:p-6">
      {isPending && <Loading label="Loading free hours" />}
      {error && <p role="alert" className="py-16 text-center">{error.message}</p>}
      {data?.turfs.length === 0 && <p className="py-16 text-center">No turfs are listed yet.</p>}
      {data?.turfs.length > 0 && <Board turfs={data.turfs} />}
    </section>
  );
}

function Board({ turfs }) {
  const today = todayInDhaka();
  const tomorrow = addDays(today, 1);
  // Late at night, today has almost nothing left to book
  const [date, setDate] = useState(hourNowInDhaka() >= 21 ? tomorrow : today);

  // One request per turf, all at the same time
  const results = useQueries({
    queries: turfs.map((turf) => ({
      queryKey: ['availability', turf._id, date],
      queryFn: () => api(`/turfs/${turf._id}/availability?date=${date}`),
    })),
  });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl">Free this evening</h2>
        <div className="flex gap-1">
          {[[today, 'Today'], [tomorrow, 'Tomorrow']].map(([value, label]) => (
            <button
              key={value} type="button" aria-pressed={date === value} onClick={() => setDate(value)}
              className="min-h-11 rounded-md px-4 font-semibold hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-3 divide-y divide-white/20">
        {turfs.map((turf, index) => (
          <li key={turf._id} className="py-3 last:pb-0">
            <p className="flex justify-between gap-3">
              <span className="font-semibold">{turf.name}</span>
              <span className="text-white/75">{turf.sport}, {turf.city}</span>
            </p>
            <Hours turf={turf} date={date} result={results[index]} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Hours({ turf, date, result }) {
  if (result.error) return <p className="flex min-h-11 items-center text-white/75">Could not load these hours.</p>;
  const freeHours = result.data?.slots.filter((slot) => slot.available).map((slot) => slot.hour);
  return (
    <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
      {EVENING.map((hour) =>
        freeHours?.includes(hour) ? (
          <Link
            key={hour} href={`/turfs/${turf._id}?date=${date}&hour=${hour}`}
            aria-label={`${turf.name}, ${slotLabel(hour)}, free`} className="slot slot-free"
          >
            {hourLabel(hour)}
          </Link>
        ) : (
          <span key={hour} className={`slot ${freeHours ? 'slot-taken' : 'text-white/60'}`}>
            {hourLabel(hour)}
            {freeHours && <span className="sr-only"> not free</span>}
          </span>
        )
      )}
    </div>
  );
}
