import Link from 'next/link';
import TurfImage from './TurfImage';
import { hourLabel, money } from '@/lib/format';

export default function TurfCard({ turf }) {
  return (
    <Link href={`/turfs/${turf._id}`} className="group block rounded-lg">
      <div className="relative overflow-hidden rounded-lg">
        <TurfImage turf={turf} className="h-48 w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
        <p className="absolute bottom-0 left-0 rounded-tr-lg bg-ink px-3 py-2 text-white">
          <strong className="narrow text-2xl">{money(turf.pricePerHour)}</strong> per hour
        </p>
      </div>
      <h3 className="mt-3 text-2xl group-hover:text-pitch">{turf.name}</h3>
      <p className="mt-1">{turf.address}, {turf.city}</p>
      <p className="text-muted">{turf.sport}, {hourLabel(turf.openHour)} to {hourLabel(turf.closeHour)}</p>
    </Link>
  );
}
