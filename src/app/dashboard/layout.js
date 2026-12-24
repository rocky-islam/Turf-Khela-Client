import { Suspense } from 'react';
import DashboardMenu from '@/components/DashboardMenu';
import PrivateRoute from '@/components/PrivateRoute';
import { Loading } from '@/components/States';

export const metadata = { title: 'Dashboard' };

export default function DashboardLayout({ children }) {
  return (
    <div className="bg-mist">
      <div className="wrap py-6 lg:py-10">
        <Suspense fallback={<Loading />}>
          <PrivateRoute>
            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
              <DashboardMenu />
              <div className="min-h-[60vh]">{children}</div>
            </div>
          </PrivateRoute>
        </Suspense>
      </div>
    </div>
  );
}
