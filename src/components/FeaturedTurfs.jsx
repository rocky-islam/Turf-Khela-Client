'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import TurfCard from './TurfCard';
import { Empty, ErrorBox, Loading } from './States';

export default function FeaturedTurfs() {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turfs', 'featured'],
    queryFn: () => api('/turfs?limit=3'),
  });
  if (isPending) return <Loading label="Loading turfs" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  if (data.turfs.length === 0) return <Empty title="No turfs yet">Own a turf? Sign up and list it first.</Empty>;
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {data.turfs.map((turf) => <TurfCard key={turf._id} turf={turf} />)}
    </div>
  );
}
