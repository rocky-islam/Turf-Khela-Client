'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isPending, logout } = useAuth();
  return (
    <header className="bg-ink text-white">
      <nav aria-label="Main" className="mx-auto flex min-h-16 max-w-6xl items-center gap-x-3 px-4 sm:gap-x-6">
        <Link href="/" className="mr-auto font-display text-2xl font-bold sm:text-3xl">
          Turf<span className="text-flood">Khela</span>
        </Link>
        <Link href="/turfs" className="py-3 hover:text-flood">Turfs</Link>
        {user && (
          <>
            <Link href="/dashboard" className="py-3 hover:text-flood">Dashboard</Link>
            <button type="button" onClick={logout} className="py-3 hover:text-flood">Log out</button>
          </>
        )}
        {!user && !isPending && (
          <>
            <Link href="/login" className="py-3 hover:text-flood">Log in</Link>
            <Link href="/register" className="btn-flood px-4">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
