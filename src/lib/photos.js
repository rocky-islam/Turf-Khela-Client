// Three photos for each sport, for turfs whose owner has not added a photo yet
const SPORT_PHOTOS = {
  Football: ['/photos/football-1.jpg', '/photos/football-2.jpg', '/photos/football-3.jpg'],
  Cricket: ['/photos/cricket-1.jpg', '/photos/cricket-2.jpg', '/photos/cricket-3.jpg'],
  Badminton: ['/photos/badminton-1.jpg', '/photos/badminton-2.jpg', '/photos/badminton-3.jpg'],
};

// The same turf always gets the same photo, because its id never changes
export function samplePhoto(turf) {
  const photos = SPORT_PHOTOS[turf.sport];
  return photos[parseInt(turf._id.slice(-4), 16) % photos.length];
}
