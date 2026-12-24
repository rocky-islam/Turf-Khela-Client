import { Suspense } from 'react';
import DashboardMenu from '@/components/DashboardMenu';
import PrivateRoute from '@/components/PrivateRoute';
import { Loading } from '@/components/States';

export const metadata = { title: 'Dashboard' };

export default function DashboardLayout({ children }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-3 pb-12 sm:pt-6">
      <Suspense fallback={<Loading />}>
        <PrivateRoute>
          <DashboardMenu />
          <div className="pt-8">{children}</div>
        </PrivateRoute>
      </Suspense>
    </div>
  );
}
