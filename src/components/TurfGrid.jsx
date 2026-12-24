'use client';

import Link from 'next/link';
import { useQueries } from '@tanstack/react-query';
import { PARTS_OF_DAY, hourLabel, money, slotLabel } from '@/lib/format';
import { slotsQuery } from '@/lib/slots';

// A timetable: one row for each turf, with its hours on the chosen date.
// A free hour links straight to the booking page with that hour chosen.
export default function TurfRows({ turfs, date, partOfDay = 'evening' }) {
  // One request per turf, all at the same time
  const results = useQueries({ queries: turfs.map((turf) => slotsQuery(turf._id, date)) });

  return (
    <ul className="divide-y divide-line border-y border-line">
      {turfs.map((turf, index) => (
        <li key={turf._id} className="grid items-center gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <h3 className="text-lg leading-snug">
              <Link href={`/turfs/${turf._id}?date=${date}`} className="hover:text-pitch">{turf.name}</Link>
            </h3>
            <p className="text-muted">{turf.address}, {turf.city}</p>
            <p className="text-muted">{turf.sport}, {money(turf.pricePerHour)} per hour</p>
          </div>
          <Hours turf={turf} date={date} part={PARTS_OF_DAY[partOfDay]} result={results[index]} />
        </li>
      ))}
    </ul>
  );
}

function Hours({ turf, date, part, result }) {
  if (result.isPending) return <p className="min-h-11 content-center text-muted">Loading hours…</p>;
  if (result.error) return <p className="min-h-11 content-center text-muted">Could not load the hours</p>;

  const hours = [];
  // Before 6 AM nearly every turf is closed, so the timetable starts there
  for (let hour = Math.max(part.from, 6); hour < part.to; hour++) hours.push(hour);
  const freeHours = result.data.filter((slot) => slot.available).map((slot) => slot.hour);

  if (!hours.some((hour) => freeHours.includes(hour))) {
    return <p className="min-h-11 content-center text-muted">Nothing free this {part.label.toLowerCase()}</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {hours.map((hour) =>
        freeHours.includes(hour) ? (
          <Link
            key={hour} href={`/turfs/${turf._id}?date=${date}&hour=${hour}`}
            aria-label={`${turf.name}, ${slotLabel(hour)}`} className="slot slot-free w-16"
          >
            {hourLabel(hour)}
          </Link>
        ) : (
          // Keeps the columns straight on wide screens. Phones show only the free hours.
          <span key={hour} aria-hidden="true" className="slot slot-taken hidden w-16 md:flex">{hourLabel(hour)}</span>
        )
      )}
    </div>
  );
}
