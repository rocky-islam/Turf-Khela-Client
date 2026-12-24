import Image from 'next/image';
import PitchArt from './PitchArt';

// The logo on a pitch, next to the login and register forms. Hidden on small screens.
export default function AuthCover() {
  return (
    <div className="relative isolate hidden items-center justify-center overflow-hidden bg-pitch lg:flex">
      <PitchArt className="absolute inset-0 -z-10 size-full opacity-40" />
      <Image src="/logo.png" alt="TurfKhela, multi-sports arena" width={560} height={527} sizes="384px" className="h-auto w-96" />
    </div>
  );
}
