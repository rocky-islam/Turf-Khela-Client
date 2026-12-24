'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { SPORTS } from '@/lib/format';
import Pagination from './Pagination';
import TurfCard from './TurfCard';
import { Empty, ErrorBox, Loading } from './States';

// The filters live in the URL, so a filtered list can be shared, bookmarked and reloaded.
export default function TurfList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();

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
      <div className="mt-6 grid gap-3 rounded-lg bg-chalk p-3 sm:grid-cols-3 sm:p-4 lg:grid-cols-[1fr_auto_auto_auto]">
        <form onSubmit={handleSearch} className="flex gap-2 sm:col-span-3 lg:col-span-1">
          <input
            key={value('search')} name="search" type="search" defaultValue={value('search')} maxLength={80}
            aria-label="Search by name or area" placeholder="Search by name or area" className="field"
          />
          <button className="btn-primary">Search</button>
        </form>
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

      <div className="mt-6">
        {isPending && <Loading label="Loading turfs" />}
        {error && <ErrorBox error={error} onRetry={refetch} />}
        {data && !error && (
          <>
            <p className="mb-5 text-muted" aria-live="polite">
              {data.total} {data.total === 1 ? 'turf' : 'turfs'} found
            </p>
            {data.turfs.length === 0 ? (
              <Empty title="No turf matches these filters">
                <button type="button" className="btn-outline mt-2" onClick={() => router.push('/turfs')}>Clear filters</button>
              </Empty>
            ) : (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {data.turfs.map((turf) => <TurfCard key={turf._id} turf={turf} />)}
              </div>
            )}
            <Pagination page={data.page} totalPages={data.totalPages} onChange={(page) => update({ page: String(page) })} />
          </>
        )}
      </div>
    </>
  );
}
