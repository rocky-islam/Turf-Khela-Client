'use client';

import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import Pagination from '@/components/Pagination';
import PrivateRoute from '@/components/PrivateRoute';
import { ErrorBox, FormError, Loading } from '@/components/States';

function Users() {
  const { user: me } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['users', page],
    queryFn: () => api(`/users?page=${page}`),
    placeholderData: keepPreviousData,
  });
  const change = useMutation({
    mutationFn: ({ id, field, value }) =>
      api(`/users/${id}/${field === 'role' ? 'role' : 'block'}`, { method: 'PATCH', body: { [field]: value } }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  if (isPending) return <Loading label="Loading users" />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  return (
    <>
      <h1 className="mb-6 text-3xl sm:text-4xl">Users</h1>
      <FormError error={change.error} />
      {change.isSuccess && <p role="status" className="text-pitch">Saved. {change.data.user.name} is now {change.data.user.isBlocked ? 'blocked' : `an active ${change.data.user.role}`}.</p>}
      <ul className="mt-3 card divide-y divide-line px-4 sm:px-6">
        {data.users.map((user) => {
          const isMe = user._id === me.id;
          return (
            <li key={user._id} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
              <div className="mr-auto min-w-0">
                <p className="font-semibold">
                  {user.name} {isMe && '(you)'}{' '}
                  {user.isBlocked && <span className="text-foul">Blocked</span>}
                </p>
                <p className="break-all text-muted">{user.email}</p>
              </div>
              <div className="flex gap-5">
                <select
                  aria-label={`Role of ${user.name}`} className="field w-auto" value={user.role} disabled={isMe || change.isPending}
                  onChange={(e) => window.confirm(`Change ${user.name} from ${user.role} to ${e.target.value}?`)
                    && change.mutate({ id: user._id, field: 'role', value: e.target.value })}
                >
                  <option value="player">Player</option>
                  <option value="owner">Owner</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  type="button" className="btn-quiet" disabled={isMe || change.isPending}
                  aria-label={`${user.isBlocked ? 'Unblock' : 'Block'} ${user.name}`}
                  onClick={() => window.confirm(`${user.isBlocked ? 'Unblock' : 'Block'} ${user.name}?`)
                    && change.mutate({ id: user._id, field: 'isBlocked', value: !user.isBlocked })}
                >
                  {user.isBlocked ? 'Unblock' : 'Block'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
    </>
  );
}

export default function UsersPage() {
  return <PrivateRoute roles={['admin']}><Users /></PrivateRoute>;
}
