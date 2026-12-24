import Link from 'next/link';
import PitchArt from '@/components/PitchArt';
import FeaturedTurfs from '@/components/FeaturedTurfs';
import TonightBoard from '@/components/TonightBoard';
import { SPORTS } from '@/lib/format';

const STEPS = [
  ['Pick a free hour', 'The slot board shows what is open right now.'],
  ['Pay online', 'We hold your slot for 35 minutes while you pay by card.'],
  ['Get approved and play', 'The owner confirms. If they decline, your payment is refunded.'],
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-pitch text-white">
        <PitchArt className="absolute inset-0 -z-10 size-full opacity-15" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:py-16 lg:grid-cols-[5fr_6fr]">
          <div>
            <h1 className="text-6xl font-extrabold leading-[0.9] sm:text-7xl xl:text-8xl">
              Get the pitch before the other team does
            </h1>
            <p className="mt-5 max-w-md text-lg">
              Find a turf near you, see which hours are free, and book your slot online.
            </p>
            <form action="/turfs" className="mt-7 flex max-w-md gap-2">
              <input name="search" aria-label="Turf name or area" placeholder="Turf name or area" maxLength={80} className="field" />
              <button className="btn-primary shrink-0 bg-ink hover:bg-white hover:text-ink">Find a turf</button>
            </form>
          </div>
          <TonightBoard />
        </div>
      </section>

      <section aria-label="Turfs by sport" className="grid sm:grid-cols-3">
        {SPORTS.map((sport) => (
          <Link key={sport} href={`/turfs?sport=${sport}`} className="group relative block h-32 overflow-hidden text-white -outline-offset-4 sm:h-56">
            <PitchArt sport={sport} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
            <span className="narrow absolute bottom-0 left-0 bg-ink px-4 py-3 text-2xl sm:text-3xl">{sport}</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-4xl sm:text-5xl">New turfs</h2>
          <Link href="/turfs" className="py-2 font-semibold text-pitch underline underline-offset-4">See all turfs</Link>
        </div>
        <FeaturedTurfs />
      </section>

      <section className="bg-chalk">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <h2 className="text-4xl sm:text-5xl">How booking works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text], index) => (
              <li key={title} className="flex gap-4">
                <span aria-hidden="true" className="narrow text-7xl text-pitch">{index + 1}</span>
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-14">
        <div>
          <h2 className="text-4xl">Own a turf?</h2>
          <p className="mt-2 max-w-lg text-muted">List it, set your hours and price, and approve bookings from your dashboard.</p>
        </div>
        <Link href="/register" className="btn-primary">Create an owner account</Link>
      </section>
    </>
  );
}
