import { Suspense } from 'react';
import AuthCover from '@/components/AuthCover';
import AuthForm from '@/components/AuthForm';
import { Loading } from '@/components/States';

export const metadata = { title: 'Log in' };

export default function Page() {
  return (
    <div className="grid lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-2">
      <AuthCover />
      <Suspense fallback={<Loading />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
