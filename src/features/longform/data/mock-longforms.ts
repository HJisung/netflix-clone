import type { LongformSeries } from "../types";

const seoulEpisodes = [
  { id: "first-light", number: 1, title: "First Light", duration: "46m", description: "A city before sunrise, seen through the routines of the people who keep it awake.", palette: "from-[#050913] via-[#1e2443] to-[#c65b48]", artwork: "04:17" },
  { id: "last-train", number: 2, title: "Last Train", duration: "52m", description: "Night-shift workers and passengers trace the final lines across a sleeping Seoul.", palette: "from-[#0c111a] via-[#1e4b64] to-[#ca7355]", artwork: "LINE 2" },
  { id: "blue-hour", number: 3, title: "Blue Hour", duration: "49m", description: "At dawn, the city changes hands and the first lights take over the skyline.", palette: "from-[#090d1b] via-[#38496c] to-[#e0955e]", artwork: "DAWN" },
];

export const longformSeries: LongformSeries[] = [
  { slug: "seoul", title: "Seoul, 04:17", eyebrow: "FRAME ORIGINAL DOCUMENTARY", rating: "12+", year: "2026", runtime: "1 season", genres: ["Documentary", "City", "Culture"], tags: ["Night city", "Observational", "4K"], description: "A quiet portrait of Seoul in the minutes before daylight. Each episode follows the people, streets, and small rituals that shape a city while most of it sleeps.", creator: "Created by Mina Park", cast: "Featuring city workers, artists, and early risers", palette: "from-[#060817] via-[#253052] to-[#d96a4d]", artwork: "04:17", seasons: [{ label: "Season 1", episodes: seoulEpisodes }] },
  { slug: "atlas", title: "Atlas of Small Things", eyebrow: "FRAME ORIGINAL SERIES", rating: "All", year: "2026", runtime: "1 season", genres: ["Essay", "Culture", "Design"], tags: ["Craft", "People", "Slow TV"], description: "An essay series about the ordinary objects that quietly hold a place, a person, and a memory together.", creator: "Created by Jiho Kim", cast: "Featuring makers and collectors", palette: "from-[#15120b] via-[#68522a] to-[#caa66a]", artwork: "ATLAS", seasons: [{ label: "Season 1", episodes: seoulEpisodes }] },
  { slug: "paper", title: "Paper Planets", eyebrow: "FRAME ORIGINAL SERIES", rating: "All", year: "2026", runtime: "1 season", genres: ["Craft", "Story", "Art"], tags: ["Paper", "Studio", "Process"], description: "Inside small studios where paper becomes architecture, landscapes, and entire imagined worlds.", creator: "Created by Yuna Lee", cast: "Featuring independent paper artists", palette: "from-[#17140f] via-[#665d4b] to-[#c9a46a]", artwork: "PAPER", seasons: [{ label: "Season 1", episodes: seoulEpisodes }] },
];

export function getLongformSeries(slug: string) {
  return longformSeries.find((series) => series.slug === slug);
}
