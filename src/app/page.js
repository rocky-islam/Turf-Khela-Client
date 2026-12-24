import Link from 'next/link';
import PitchArt from '@/components/PitchArt';
import FeaturedTurfs from '@/components/FeaturedTurfs';
import { SPORTS } from '@/lib/format';

const STEPS = [
  ['Pick a free hour', 'The slot board shows what is open right now.'],
  ['Pay online', 'We hold your slot for 35 minutes while you pay by card.'],
  ['Get approved and play', 'The owner confirms. If they decline, your payment is refunded.'],
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <PitchArt className="absolute inset-0 -z-20 size-full opacity-50" />
        {/* Fades the pitch lines out behind the text */}
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink from-50% to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h1 className="max-w-2xl text-5xl font-bold leading-none sm:text-7xl">
            Get the pitch before the other team does
          </h1>
          <p className="mt-5 max-w-lg text-lg">
            Find a turf near you, see which hours are free, and book your slot online.
          </p>
          <form action="/turfs" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input name="search" aria-label="Turf name or area" placeholder="Turf name or area" maxLength={80} className="field" />
            <button className="btn-flood shrink-0">Find a turf</button>
          </form>
          <p className="mt-5 flex flex-wrap gap-x-5">
            {SPORTS.map((sport) => (
              <Link key={sport} href={`/turfs?sport=${sport}`} className="py-2 underline decoration-flood underline-offset-4 hover:text-flood">
                {sport}
              </Link>
            ))}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-4xl">New turfs</h2>
          <Link href="/turfs" className="py-2 font-semibold text-pitch underline">See all turfs</Link>
        </div>
        <FeaturedTurfs />
      </section>
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-4xl">How booking works</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text], index) => (
              <li key={title} className="border-t-4 border-pitch pt-4">
                <h3 className="text-2xl">{index + 1}. {title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
