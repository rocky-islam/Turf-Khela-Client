'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Empty, ErrorBox, Loading } from './States';

// Wrap a page in this to make it private. "roles" is optional.
// This is only for a good user experience: the real security is on the server.
export default function PrivateRoute({ roles, children }) {
  const { user, isPending, error } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const isLoggedOut = !isPending && !error && !user;

  useEffect(() => {
    if (!isLoggedOut) return;
    const currentPage = query ? `${pathname}?${query}` : pathname;
    router.replace(`/login?redirect=${encodeURIComponent(currentPage)}`);
  }, [isLoggedOut, pathname, query, router]);

  if (error) return <ErrorBox error={error} />;
  if (!user) return <Loading label="Checking your login" />;
  if (roles && !roles.includes(user.role)) {
    return <Empty title="This page is not for your role">Use the menu to go back to your dashboard.</Empty>;
  }
  return children;
}
