export type TeamSlug = 'redbull' | 'ferrari' | 'mclaren';

export interface TeamTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  card: string;
}

export interface Driver {
  id: string;
  name: string;
  surname: string;
  number: number;
  image: string;
  description: string;
  country: string;
}

export interface TeamStat {
  label: string;
  value: string;
  unit?: string;
  variant?: 'default' | 'blue' | 'red' | 'yellow' | 'orange';
}

export interface TelemetryItem {
  label: string;
  value: number;
}

export interface GarageStatus {
  tyreCompound: string;
  raceMode: string;
  weather: string;
  pitStopTime: string;
}

export interface TeamCar {
  name: string;
  year: string;
  image: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export interface NextRace {
  title: string;
  circuit: string;
  location: string;
  countryFlag: string;
  date: string;
  daysLeft: number;
  trackImage: string;
}

export interface Team {
  slug: TeamSlug;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  logo: string;
  fullLogo: string;
  teamLink: string;
  heroPattern: string;
  theme: TeamTheme;
  car: TeamCar;
  drivers: Driver[];
  stats: TeamStat[];
  telemetry: TelemetryItem[];
  garageStatus: GarageStatus;
  quote: string;
}

export type TeamNavigationItem = Pick<Team, 'shortName' | 'slug' | 'logo'>;
