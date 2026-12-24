'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { PARTS_OF_DAY, SPORTS, dateLabel, firstBookableDate, isBookableDate, todayInDhaka } from '@/lib/format';
import Pagination from './Pagination';
import TurfGrid from './TurfGrid';
import { Empty, ErrorBox, Loading } from './States';

// The filters live in the URL, so a filtered list can be shared, bookmarked and reloaded.
export default function TurfList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // The date and time of day only choose which hours we show. The server filters by the rest.
  const date = isBookableDate(searchParams.get('date')) ? searchParams.get('date') : firstBookableDate();
  const partOfDay = Object.hasOwn(PARTS_OF_DAY, searchParams.get('time')) ? searchParams.get('time') : 'evening';
  const serverParams = new URLSearchParams(searchParams);
  serverParams.delete('date');
  serverParams.delete('time');
  serverParams.set('limit', '8'); // fills whole rows of 2 or 4 cards
  const queryString = serverParams.toString();

  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['turfs', queryString],
    queryFn: () => api(`/turfs?${queryString}`),
    placeholderData: keepPreviousData, // keep the old list on screen while the new one loads
  });

  function update(changes) {
    const next = new URLSearchParams(searchParams);
    next.delete('page'); // a new filter starts again from page 1
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    router.push(`/turfs?${next}`);
  }

  function handleSearch(event) {
    event.preventDefault();
    update({ search: new FormData(event.currentTarget).get('search').trim() });
  }

  const value = (name) => searchParams.get(name) || '';

  return (
    <>
      <div className="grid gap-3 rounded-2xl bg-mist p-3 sm:p-4 xl:grid-cols-[1fr_1.6fr]">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            key={value('search')} name="search" type="search" defaultValue={value('search')} maxLength={80}
            aria-label="City, area or turf name" placeholder="City, area or turf name" className="field"
          />
          <button className="btn-primary">Search</button>
        </form>
        {/* Phones hide the filters behind this button, so the first turf stays on the screen */}
        <button type="button" className="btn-outline sm:hidden" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}>
          {showFilters ? 'Hide filters' : 'Date and filters'}
        </button>
        <div className={`${showFilters ? 'grid' : 'hidden'} grid-cols-2 gap-3 sm:grid sm:grid-cols-5`}>
          <input
            type="date" aria-label="Date" className="field max-sm:col-span-2" value={date} min={todayInDhaka()}
            onChange={(e) => update({ date: e.target.value })}
          />
          <select aria-label="Time of day" className="field" value={partOfDay} onChange={(e) => update({ time: e.target.value })}>
            {Object.entries(PARTS_OF_DAY).map(([key, part]) => <option key={key} value={key}>{part.label}</option>)}
          </select>
          <select aria-label="Sport" className="field" value={value('sport')} onChange={(e) => update({ sport: e.target.value })}>
            <option value="">All sports</option>
            {SPORTS.map((sport) => <option key={sport}>{sport}</option>)}
          </select>
          <select aria-label="City" className="field" value={value('city')} onChange={(e) => update({ city: e.target.value })}>
            <option value="">All cities</option>
            {data?.cities.map((city) => <option key={city}>{city}</option>)}
          </select>
          <select aria-label="Sort" className="field" value={value('sort')} onChange={(e) => update({ sort: e.target.value })}>
            <option value="">Newest first</option>
            <option value="price-low">Lowest price</option>
            <option value="price-high">Highest price</option>
          </select>
        </div>
      </div>

      {isPending && <Loading label="Loading turfs" />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data && !error && data.turfs.length === 0 && (
        <Empty title="No turfs found">
          <p>Try another area, or look at all turfs.</p>
          <button type="button" className="btn-outline mt-4" onClick={() => router.push('/turfs')}>Show all turfs</button>
        </Empty>
      )}
      {data && !error && data.turfs.length > 0 && (
        <>
          <p className="mt-8 mb-5 text-lg text-muted" aria-live="polite">
            {data.total} {data.total === 1 ? 'turf' : 'turfs'}, {PARTS_OF_DAY[partOfDay].label.toLowerCase()} of {dateLabel(date)}
          </p>
          <TurfGrid turfs={data.turfs} date={date} partOfDay={partOfDay} />
          <Pagination page={data.page} totalPages={data.totalPages} onChange={(page) => update({ page: String(page) })} />
        </>
      )}
    </>
  );
}
