'use client';

import Link from 'next/link';
import { useQueries } from '@tanstack/react-query';
import { PARTS_OF_DAY, hourLabel, money, slotLabel } from '@/lib/format';
import { slotsQuery } from '@/lib/slots';
import Icon from './Icon';
import TurfPhoto from './TurfPhoto';

// Turf cards with the real free hours of the chosen date.
// A free hour links straight to the booking page with that hour chosen.
export default function TurfGrid({ turfs, date, partOfDay = 'evening' }) {
  // One request per turf, all at the same time
  const results = useQueries({ queries: turfs.map((turf) => slotsQuery(turf._id, date)) });

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {turfs.map((turf, index) => (
        <li key={turf._id} className="card group flex flex-col overflow-hidden">
          <Link href={`/turfs/${turf._id}?date=${date}`} className="block -outline-offset-4">
            <div className="relative h-52 overflow-hidden bg-moss">
              <TurfPhoto turf={turf} sizes="(min-width: 1536px) 380px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
            </div>
            <div className="px-5 pt-4">
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-muted">{turf.sport}</span>
                <span><strong className="text-xl">{money(turf.pricePerHour)}</strong> <span className="text-muted">/ hour</span></span>
              </p>
              <h3 className="mt-1 wrap-anywhere group-hover:text-pitch">{turf.name}</h3>
              <p className="mt-1 flex gap-1.5 text-muted"><Icon name="pin" className="mt-0.5 size-5" />{turf.address}, {turf.city}</p>
            </div>
          </Link>
          <div className="p-5 pt-4">
            <Hours turf={turf} date={date} part={PARTS_OF_DAY[partOfDay]} result={results[index]} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Hours({ turf, date, part, result }) {
  const lineStyle = 'flex min-h-24 items-center border-t border-line pt-4 text-muted';
  if (result.isPending) return <p className={lineStyle}>Loading hours…</p>;
  if (result.error) return <p className={lineStyle}>Could not load the hours</p>;

  const free = result.data.filter((slot) => slot.available && slot.hour >= part.from && slot.hour < part.to);
  if (free.length === 0) return <p className={lineStyle}>Nothing free this {part.label.toLowerCase()}</p>;
  return (
    <div className="min-h-24 border-t border-line pt-4">
      <p className="mb-2 text-sm text-muted">Free this {part.label.toLowerCase()}</p>
      <div className="flex flex-wrap gap-1.5">
        {free.map(({ hour }) => (
          <Link
            key={hour} href={`/turfs/${turf._id}?date=${date}&hour=${hour}`}
            aria-label={`${turf.name}, ${slotLabel(hour)}`} className="slot slot-free px-2.5"
          >
            {hourLabel(hour)}
          </Link>
        ))}
      </div>
    </div>
  );
}
