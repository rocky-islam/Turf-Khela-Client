'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { SPORTS, hourLabel } from '@/lib/format';
import { FormError } from './States';

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block">{label}</span>
      {children}
    </label>
  );
}

function HourSelect({ name, defaultValue, from, to }) {
  const hours = Array.from({ length: to - from + 1 }, (_, index) => from + index);
  return (
    <select name={name} defaultValue={defaultValue} className="field">
      {hours.map((hour) => (
        <option key={hour} value={hour}>{hour === 24 ? 'Midnight' : hourLabel(hour)}</option>
      ))}
    </select>
  );
}

// Used for both "add" (no turf given) and "edit"
export default function TurfForm({ turf }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: (body) => {
      if (body.closeHour <= body.openHour) throw new Error('Closing time must be after opening time');
      return turf
        ? api(`/turfs/${turf._id}`, { method: 'PUT', body })
        : api('/turfs', { method: 'POST', body });
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      router.push('/dashboard/turfs');
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    save.mutate({
      ...values, // form values are always text, the server wants numbers here
      pricePerHour: Number(values.pricePerHour),
      openHour: Number(values.openHour),
      closeHour: Number(values.closeHour),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="card grid max-w-4xl gap-x-4 p-5 sm:p-8 gap-y-5 sm:grid-cols-2">
      <Field label="Turf name">
        <input name="name" required minLength={3} maxLength={80} defaultValue={turf?.name} className="field" />
      </Field>
      <Field label="Sport">
        <select name="sport" defaultValue={turf?.sport} className="field">
          {SPORTS.map((sport) => <option key={sport}>{sport}</option>)}
        </select>
      </Field>
      <Field label="City">
        <input name="city" required minLength={2} maxLength={40} defaultValue={turf?.city} className="field" />
      </Field>
      <Field label="Address">
        <input name="address" required minLength={5} maxLength={200} defaultValue={turf?.address} className="field" />
      </Field>
      <Field label="Opens at">
        <HourSelect name="openHour" from={0} to={23} defaultValue={turf?.openHour ?? 8} />
      </Field>
      <Field label="Closes at">
        <HourSelect name="closeHour" from={1} to={24} defaultValue={turf?.closeHour ?? 22} />
      </Field>
      <Field label="Price per hour (BDT)">
        <input name="pricePerHour" type="number" required min={100} max={50000} step={1} defaultValue={turf?.pricePerHour} className="field" />
      </Field>
      <Field label="Photo link (optional)">
        <input name="image" type="url" pattern="https://.*" title="Must start with https://" defaultValue={turf?.image} className="field" />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Description">
          <textarea name="description" rows={4} maxLength={1000} defaultValue={turf?.description} className="field" />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn-primary" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : turf ? 'Save changes' : 'Add turf'}
        </button>
        <FormError error={save.error} />
      </div>
    </form>
  );
}
