export interface RaceWinner {
  year: number;
  driver: string;
  team: string;
}

export interface Race {
  id: string;
  round: number;
  name: string;
  shortName: string;
  circuit: string;
  location: string;
  country: string;
  date: string;
  accent: string;
  lengthKm: number;
  laps: number;
  firstGrandPrix: number;
  lapRecord: string;
  history: string;
  previousWinners: RaceWinner[];
  assets: {
    flag: string;
    hero: string;
    track: string;
  };
}
