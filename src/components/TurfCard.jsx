import Link from 'next/link';
import TurfImage from './TurfImage';
import { hourLabel, money } from '@/lib/format';

export default function TurfCard({ turf }) {
  return (
    <Link href={`/turfs/${turf._id}`} className="panel group flex flex-col overflow-hidden transition-colors hover:border-pitch">
      <TurfImage turf={turf} className="h-40 w-full" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-2xl leading-tight group-hover:text-pitch">{turf.name}</h3>
        <p className="mt-1 text-muted">{turf.address}, {turf.city}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span className="text-sm text-muted">
            {turf.sport}, {hourLabel(turf.openHour)} to {hourLabel(turf.closeHour)}
          </span>
          <span className="whitespace-nowrap">
            <strong className="font-display text-2xl">{money(turf.pricePerHour)}</strong>
            <span className="text-sm text-muted">/hour</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
