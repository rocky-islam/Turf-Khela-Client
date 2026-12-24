import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import TurfList from '@/components/TurfList';
import { Loading } from '@/components/States';

export const metadata = { title: 'Find a turf' };

export default function TurfsPage() {
  return (
    <>
      <PageHeader title="Find a turf">Choose a date to see which hours are free.</PageHeader>
      <div className="wrap pt-6 pb-16 lg:pt-8 lg:pb-24">
        <Suspense fallback={<Loading />}>
          <TurfList />
        </Suspense>
      </div>
    </>
  );
}
