import Image from 'next/image';
import Link from 'next/link';
import Faq from '@/components/Faq';
import HomeTurfs from '@/components/HomeTurfs';
import OwnerBand from '@/components/OwnerBand';
import Steps from '@/components/Steps';
import TurfFacts from '@/components/TurfFacts';
import { FAQ } from '@/lib/faq';
import { SPORTS } from '@/lib/format';

const SPORT_TILES = [
  ['Football', '/photos/football-1.jpg'],
  ['Cricket', '/photos/cricket-1.jpg'],
  ['Badminton', '/photos/badminton-1.jpg'],
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        {/* The photo fades into the background colour, so the text always stays readable */}
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/5">
          <Image src="/photos/hero.jpg" alt="" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[60%_50%]" />
          <div className="absolute inset-0 bg-ink/60 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:via-ink/20 lg:to-transparent" />
        </div>
        <div className="wrap py-16 sm:py-24 xl:py-32">
          <h1 className="max-w-3xl text-5xl leading-[1.02] tracking-tight sm:text-7xl xl:text-8xl">
            Get the pitch before the other team does
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            Find a football, cricket or badminton turf near you, see its free hours, and book online.
          </p>
          <form action="/turfs" className="mt-10 grid max-w-4xl gap-3 rounded-2xl bg-white p-3 text-ink sm:grid-cols-2 sm:p-4 lg:grid-cols-[1.5fr_1fr_1fr_auto] lg:items-end">
            <label className="sm:max-lg:col-span-2">
              <span className="mb-1 block text-sm font-semibold">Where</span>
              <input name="search" placeholder="City, area or turf name" maxLength={80} className="field" />
            </label>
            <label>
              <span className="mb-1 block text-sm font-semibold">Sport</span>
              <select name="sport" className="field">
                <option value="">Any sport</option>
                {SPORTS.map((sport) => <option key={sport}>{sport}</option>)}
              </select>
            </label>
            <label>
              <span className="mb-1 block text-sm font-semibold">Date</span>
              <input name="date" type="date" className="field" />
            </label>
            <button className="btn-primary sm:max-lg:col-span-2">Find a turf</button>
          </form>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <HomeTurfs />
      </section>

      <section className="bg-mist">
        <div className="wrap py-16 lg:py-24">
          <h2>What are you playing?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SPORT_TILES.map(([sport, photo]) => (
              <Link key={sport} href={`/turfs?sport=${sport}`} className="group relative isolate flex h-64 items-end overflow-hidden rounded-2xl p-6 text-white lg:h-96">
                <Image src={photo} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/30 to-transparent" />
                <span>
                  <span className="block text-3xl font-bold">{sport}</span>
                  <span className="text-lg text-white/90 underline-offset-4 group-hover:underline">See {sport.toLowerCase()} turfs</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="mb-12">How booking works</h2>
        <Steps />
      </section>

      <section className="bg-mist">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="relative h-72 overflow-hidden rounded-2xl sm:h-[28rem]">
            <Image src="/photos/about.jpg" alt="A man kicking a ball on a sunny field" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2>Less phoning, more playing</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Turfs are usually booked by phone. You cannot see which hours are free, and sometimes the same hour is sold to two teams. TurfKhela puts every free hour on one page and gives each one to a single team.
            </p>
            <TurfFacts />
            <Link href="/about" className="btn-outline mt-8">About TurfKhela</Link>
          </div>
        </div>
      </section>

      <OwnerBand />

      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
        <div>
          <h2>Good to know</h2>
          <p className="mt-3 text-lg text-muted">Something else? <Link href="/help" className="link">See all answers</Link></p>
        </div>
        <Faq items={FAQ.slice(0, 4)} />
      </section>
    </>
  );
}
