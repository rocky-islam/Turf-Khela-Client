'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { addDays, firstBookableDate, todayInDhaka } from '@/lib/format';
import TurfRows from './TurfRows';
import { Empty, ErrorBox, Loading } from './States';

// The home page timetable: real free hours, today or tomorrow
export default function TonightBoard() {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turfs', 'home'],
    queryFn: () => api('/turfs?limit=5'),
  });

  if (isPending) return <Loading label="Loading free hours" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  if (data.turfs.length === 0) return <Empty title="No turfs yet">Own a turf? Sign up and list it first.</Empty>;
  return <Board turfs={data.turfs} />;
}

function Board({ turfs }) {
  const [date, setDate] = useState(firstBookableDate);
  const today = todayInDhaka();
  const isToday = date === today;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <h2>Free {isToday ? 'this' : 'tomorrow'} evening</h2>
        <button type="button" className="btn-quiet" onClick={() => setDate(isToday ? addDays(today, 1) : today)}>
          Show {isToday ? 'tomorrow' : 'today'}
        </button>
      </div>
      <TurfRows turfs={turfs} date={date} />
    </>
  );
}
