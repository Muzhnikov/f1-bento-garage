import type { Driver, TeamSlug } from './team';

export interface DriverResult {
  round: string;
  points: number;
  finish: number | 'DNF' | 'DNS' | '—';
  qualifying: number | 'DQ' | 'RT' | '—';
}

export interface DriverProfile extends Driver {
  team: {
    slug: TeamSlug;
    name: string;
    color: string;
    logo: string;
    car: string;
  };
  born: string;
  debut: string;
  biography: string;
  achievements: {
    titles: number;
    wins: number;
    podiums: number;
    poles: number;
  };
  career: {
    period: string;
    team: string;
    description: string;
    image: string;
  }[];
  circuit: { name: string; asset: string; image: string; description: string };
  moments: {
    year: string;
    title: string;
    description: string;
    image: string;
  }[];
  results: DriverResult[];
}
