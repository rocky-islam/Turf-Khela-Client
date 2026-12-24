'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { firstBookableDate } from '@/lib/format';
import TurfGrid from './TurfGrid';

// Four other turfs: first the same city, then the same sport. An extra, so it stays silent when there are none or they fail to load.
export default function MoreTurfs({ turf }) {
  const { data } = useQuery({
    queryKey: ['turfs', 'more'],
    queryFn: () => api('/turfs?limit=24'),
  });
  const closeness = (other) => (other.city === turf.city ? 2 : 0) + (other.sport === turf.sport ? 1 : 0);
  const others = data?.turfs
    .filter((other) => other._id !== turf._id)
    .sort((a, b) => closeness(b) - closeness(a))
    .slice(0, 4);
  if (!others?.length) return null;
  return (
    <section className="bg-mist">
      <div className="wrap py-14 lg:py-20">
        <h2 className="mb-8">More turfs</h2>
        <TurfGrid turfs={others} date={firstBookableDate()} />
      </div>
    </section>
  );
}
