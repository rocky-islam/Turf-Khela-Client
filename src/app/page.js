import Link from 'next/link';
import TonightBoard from '@/components/TonightBoard';
import { SPORTS } from '@/lib/format';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="py-12 sm:py-20">
        <h1 className="max-w-2xl text-4xl leading-[1.1] tracking-tight sm:text-6xl sm:leading-[1.05]">
          Get the pitch before the other team does
        </h1>
        <p className="mt-4 max-w-lg text-lg text-muted">
          See which hours are free at turfs near you, and book one online.
        </p>
        <form action="/turfs" className="mt-8 grid max-w-2xl gap-2 sm:grid-cols-[1fr_10rem_auto]">
          <input name="search" aria-label="City, area or turf name" placeholder="City, area or turf name" maxLength={80} className="field" />
          <select name="sport" aria-label="Sport" className="field">
            <option value="">Any sport</option>
            {SPORTS.map((sport) => <option key={sport}>{sport}</option>)}
          </select>
          <button className="btn-primary">Find a turf</button>
        </form>
      </section>

      <section>
        <TonightBoard />
        <Link href="/turfs" className="mt-5 inline-block py-2 font-semibold text-pitch hover:text-ink">See all turfs</Link>
      </section>

      <section className="grid gap-8 py-16 sm:grid-cols-2 sm:gap-12 sm:py-20">
        <div>
          <h2>Pay online, play on time</h2>
          <p className="mt-2 max-w-md text-muted">
            We hold your hour for 35 minutes while you pay by card. Then the turf owner approves it. If they decline, you get your money back.
          </p>
        </div>
        <div>
          <h2>Own a turf?</h2>
          <p className="mt-2 max-w-md text-muted">
            Set your hours and price, and approve bookings from your dashboard.{' '}
            <Link href="/register" className="text-ink underline underline-offset-4 hover:text-pitch">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
