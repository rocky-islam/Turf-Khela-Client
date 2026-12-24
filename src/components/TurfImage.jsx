import PitchArt from './PitchArt';

export default function TurfImage({ turf, className = '' }) {
  if (!turf.image) return <PitchArt sport={turf.sport} className={className} />;
  // Owners paste links from any website, so next/image (which needs a fixed list of sites) does not fit
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={turf.image} alt={turf.name} loading="lazy" className={`object-cover ${className}`} />;
}
