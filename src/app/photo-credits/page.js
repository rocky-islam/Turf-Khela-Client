import Image from 'next/image';
import PageHeader from '@/components/PageHeader';

export const metadata = { title: 'Photo credits' };

const CREDITS = [
  { photo: '/photos/hero.jpg', title: "Soccer Field", by: "Abigail Keenan", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://stocksnap.io/photo/soccer-field-5FKA3VHPRW' },
  { photo: '/photos/owners.jpg', title: "Floodlit football pitch", by: "rawpixel", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://www.rawpixel.com/image/5952427/free-public-domain-cc0-photo' },
  { photo: '/photos/about.jpg', title: "Guy Man", by: "Negative Space", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://stocksnap.io/photo/guy-man-XR731ZM77K' },
  { photo: '/photos/football-1.jpg', title: "Sam Kerr Football Centre, October 2024 09", by: "Samuel Wiki", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=154476428' },
  { photo: '/photos/football-2.jpg', title: "Still Items", by: "Markus Spiske", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://stocksnap.io/photo/still-items-KTQZYM7YXM' },
  { photo: '/photos/football-3.jpg', title: "Soccer ball on grass", by: "rawpixel", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://www.rawpixel.com/image/5916861/image-public-domain-green-free' },
  { photo: '/photos/cricket-1.jpg', title: "Malahide Cricket Ground 2013", by: "Dan Heap", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=30318622' },
  { photo: '/photos/cricket-2.jpg', title: "GandM Flare DXM bat-Purist 156g ball", by: "Marie-Lan Nguyen", license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/', source: 'https://commons.wikimedia.org/w/index.php?curid=24189896' },
  { photo: '/photos/cricket-3.jpg', title: "Edgbaston Cricket Ground Pavillion", by: "Ronald Iguana", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=9002209' },
  { photo: '/photos/badminton-1.jpg', title: "Badminton", by: "rawpixel", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://www.rawpixel.com/image/3338061/free-photo-image-badminton-cc0-creative-commons' },
  { photo: '/photos/badminton-2.jpg', title: "Chun Yeung Estate Level 1 podium Badminton Court 202010", by: "Wpcpey", license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=95010485' },
  { photo: '/photos/badminton-3.jpg', title: "Kam Fung Court Badminton Court 201401", by: "Wing1990hk", license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=40696074' },
];

export default function PhotoCreditsPage() {
  return (
    <>
      <PageHeader title="Photo credits">
        Thank you to the photographers who share their work. We resized and cropped the photos. They show the sport, not the turfs listed on this site.
      </PageHeader>
      <ul className="wrap grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:py-16 2xl:grid-cols-4">
        {CREDITS.map((credit) => (
          <li key={credit.photo} className="card overflow-hidden">
            <div className="relative h-44">
              <Image src={credit.photo} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-lg sm:text-lg"><a href={credit.source} className="underline underline-offset-4 hover:text-pitch">{credit.title}</a></h2>
              <p className="mt-1 text-muted">By {credit.by}, <a href={credit.licenseUrl} className="underline underline-offset-4 hover:text-ink">{credit.license}</a></p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
