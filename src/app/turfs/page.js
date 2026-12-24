import { Suspense } from 'react';
import TurfList from '@/components/TurfList';
import { Loading } from '@/components/States';

export const metadata = { title: 'All turfs' };

export default function TurfsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <h1>Find a turf</h1>
      <Suspense fallback={<Loading />}>
        <TurfList />
      </Suspense>
    </div>
  );
}
