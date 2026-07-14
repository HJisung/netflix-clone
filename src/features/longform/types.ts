export type Episode = {
  id: string;
  number: number;
  title: string;
  duration: string;
  description: string;
  palette: string;
  artwork: string;
};

export type Season = {
  label: string;
  episodes: Episode[];
};

export type LongformSeries = {
  slug: string;
  title: string;
  eyebrow: string;
  rating: string;
  year: string;
  runtime: string;
  genres: string[];
  tags: string[];
  description: string;
  creator: string;
  cast: string;
  palette: string;
  artwork: string;
  seasons: Season[];
};
