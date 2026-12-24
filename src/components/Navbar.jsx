'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isPending, logout } = useAuth();
  const linkStyle = 'py-3 hover:text-pitch';
  return (
    <header className="border-b border-line">
      <nav aria-label="Main" className="mx-auto flex min-h-16 max-w-5xl items-center gap-x-5 px-4 sm:gap-x-8">
        <Link href="/" className="mr-auto text-xl font-semibold text-pitch">TurfKhela</Link>
        <Link href="/turfs" className={linkStyle}>Turfs</Link>
        {user && (
          <>
            <Link href="/dashboard" className={linkStyle}>Dashboard</Link>
            <button type="button" onClick={logout} className={linkStyle}>Log out</button>
          </>
        )}
        {!user && !isPending && (
          <>
            <Link href="/login" className={linkStyle}>Log in</Link>
            <Link href="/register" className={linkStyle}>Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
