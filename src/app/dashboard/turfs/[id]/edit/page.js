'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import PrivateRoute from '@/components/PrivateRoute';
import TurfForm from '@/components/TurfForm';
import { ErrorBox, Loading } from '@/components/States';

function EditTurf() {
  const { id } = useParams();
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turf', id],
    queryFn: () => api(`/turfs/${id}`),
  });
  if (isPending) return <Loading label="Loading turf" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <>
      <h1 className="mb-6 text-3xl sm:text-4xl">Edit {data.turf.name}</h1>
      <TurfForm turf={data.turf} />
    </>
  );
}

export default function EditTurfPage() {
  return <PrivateRoute roles={['owner']}><EditTurf /></PrivateRoute>;
}
