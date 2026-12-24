import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useAuth() {
  const queryClient = useQueryClient();

  const { data: user, isPending, error } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      try {
        return (await api('/auth/me')).user;
      } catch (error) {
        // 401 = not logged in, 403 = blocked. Both simply mean "no user".
        if (error.status === 401 || error.status === 403) return null;
        throw error;
      }
    },
  });

  const setUser = (newUser) => queryClient.setQueryData(['me'], newUser);

  async function logout() {
    await api('/auth/logout', { method: 'POST' });
    // A full reload on purpose: it clears all cached private data
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign('/');
  }

  return { user, isPending, error, setUser, logout };
}
