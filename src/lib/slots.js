import { api } from '@/lib/api';

// The free and taken hours of one turf on one day.
// Used in several places, so the key and the request are written only once.
export const slotsQuery = (turfId, date) => ({
  queryKey: ['availability', turfId, date],
  queryFn: async () => (await api(`/turfs/${turfId}/availability?date=${date}`)).slots,
  staleTime: 0, // slots change fast, always ask again
});
