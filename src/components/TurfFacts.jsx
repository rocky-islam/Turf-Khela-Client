'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { SPORTS } from '@/lib/format';

// Real numbers, counted by the server. Nothing is shown until they arrive.
export default function TurfFacts() {
  const { data } = useQuery({ queryKey: ['turfs', 'facts'], queryFn: () => api('/turfs?limit=1') });
  const facts = data && [[data.total, 'turfs to choose from'], [data.cities.length, data.cities.length === 1 ? 'city' : 'cities'], [SPORTS.length, 'sports']];
  return (
    <dl className="mt-8 flex min-h-20 flex-wrap gap-x-12 gap-y-4">
      {facts?.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-muted">{label}</dt>
          <dd className="text-4xl font-bold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
