import Image from 'next/image';
import { samplePhoto } from '@/lib/photos';

// The owner's own photo, or a sample photo of the sport. The parent box decides the size.
export default function TurfPhoto({ turf, sizes, className = '' }) {
  const style = `absolute inset-0 size-full object-cover ${className}`;
  // Owners paste links from any website, so next/image (which needs a fixed list of sites) does not fit
  // eslint-disable-next-line @next/next/no-img-element
  if (turf.image) return <img src={turf.image} alt={turf.name} loading="lazy" className={style} />;
  return <Image src={samplePhoto(turf)} alt="" fill sizes={sizes} className={style} />;
}
