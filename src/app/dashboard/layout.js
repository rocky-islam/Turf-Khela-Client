import { Suspense } from 'react';
import DashboardMenu from '@/components/DashboardMenu';
import PrivateRoute from '@/components/PrivateRoute';
import { Loading } from '@/components/States';

export const metadata = { title: 'Dashboard' };

export default function DashboardLayout({ children }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <Suspense fallback={<Loading />}>
        <PrivateRoute>
          <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
            <DashboardMenu />
            <div className="min-w-0">{children}</div>
          </div>
        </PrivateRoute>
      </Suspense>
    </div>
  );
}
