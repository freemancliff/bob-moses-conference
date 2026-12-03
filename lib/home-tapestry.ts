// Home page "Gathered in Community" tapestry: photos drawn from every conference that has them
// (2023 MIT, 2025 BU, 2026 Part I in Montgomery, 2026 Part II at MIT), interleaved so no single
// event dominates. The first tile renders large. Add or reorder freely; sources live in lib/*-photos.ts.
import type { Photo } from "./eji-photos";
import { friday, saturday, sunday } from "./eji-photos";
import { archivePhotos } from "./archive-photos";
import { mitWelcome, mitMacArthur, mitCommunity, mitArt } from "./mit-photos";

const a = (year: string, i: number) => archivePhotos[year][i];

export const homeTapestry: Photo[] = [
  sunday[0], // 2026 Montgomery group photo (large anchor)
  a("2023", 0),
  mitCommunity[0],
  a("2025", 2),
  saturday[4],
  a("2023", 5),
  mitWelcome[0],
  a("2025", 7),
  mitMacArthur[1], // large
  friday[5],
  a("2023", 8),
  a("2025", 0),
  mitArt[0],
  sunday[2],
  a("2023", 3),
];
