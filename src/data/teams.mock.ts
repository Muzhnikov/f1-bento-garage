import type { Team } from '@/types/team';

export const teamsMock: Team[] = [
  {
    slug: 'redbull',
    name: 'Oracle Red Bull Racing',
    shortName: 'Red Bull',
    subtitle: 'The Bulls Are Charging',
    description:
      'Aggressive engineering, ruthless race execution and a new generation of Red Bull speed.',
    logo: '/images/teams/redbull-bulls-logo.png',
    fullLogo: '/images/teams/redbull-logo.png',
    teamLink: 'https://www.redbullracing.com/',
    heroPattern: '/images/patterns/redbull-pattern.webp',
    theme: {
      primary: '#3671c6',
      secondary: '#E10600',
      accent: '#FFD400',
      background: '#030713',
      card: '#07101D',
    },
    car: {
      name: 'RB22',
      year: '2026 Challenger',
      image: '/images/cars/redbull-car.jpg',
      specs: [
        { label: 'Top Speed', value: '354.6 km/h' },
        { label: 'Power Unit', value: 'Red Bull Ford' },
        { label: 'Weight', value: '768 kg' },
        { label: 'Aero Balance', value: '56.2%' },
      ],
    },
    drivers: [
      {
        id: 'max-verstappen',
        name: 'Max',
        surname: 'Verstappen',
        number: 1,
        image: '/images/drivers/verstappen.png',
        country: 'Netherlands',
        description:
          'Relentless race pace, sharp defensive instincts and complete control under pressure.',
      },
      {
        id: 'isack-hadjar',
        name: 'Isack',
        surname: 'Hadjar',
        number: 6,
        image: '/images/drivers/hadjar.png',
        country: 'France',
        description:
          'Explosive young talent with aggressive race craft and a fearless attacking style.',
      },
    ],
    stats: [
      { label: 'Wins', value: '120+', variant: 'red' },
      { label: 'Podiums', value: '290+', variant: 'blue' },
      { label: 'Top Speed', value: '354.6', unit: 'km/h', variant: 'yellow' },
      { label: 'Fastest Pit Stop', value: '1.82', unit: 'sec', variant: 'red' },
    ],
    telemetry: [
      { label: 'Speed', value: 93 },
      { label: 'Tyre Life', value: 76 },
      { label: 'ERS', value: 82 },
      { label: 'Downforce', value: 88 },
    ],
    garageStatus: {
      tyreCompound: 'soft',
      raceMode: 'qualify',
      weather: {
        temperatureC: 23,
        condition: 'clear',
      },
      pitStopTime: '1.82s',
    },
    quote: 'Built to hunt. Engineered to win.',
  },

  {
    slug: 'ferrari',
    name: 'Scuderia Ferrari HP',
    shortName: 'Ferrari',
    subtitle: 'Maranello Legacy',
    description:
      "The most iconic name in Formula 1, now combining Leclerc's one-lap speed with Hamilton's championship experience.",
    logo: '/images/teams/ferrari-horse-logo.png',
    fullLogo: '/images/teams/ferrari-logo.png',
    teamLink: 'https://www.ferrari.com/en-EN/formula1',
    heroPattern: '/images/patterns/ferrari-pattern.webp',
    theme: {
      primary: '#ED1131',
      secondary: '#8F0E18',
      accent: '#FFD000',
      background: '#070202',
      card: '#100506',
    },
    car: {
      name: 'SF-26',
      year: '2026 Challenger',
      image: '/images/cars/ferrari-car.jpg',
      specs: [
        { label: 'Top Speed', value: '352.8 km/h' },
        { label: 'Power Unit', value: 'Ferrari' },
        { label: 'Weight', value: '768 kg' },
        { label: 'Aero Balance', value: '55.7%' },
      ],
    },
    drivers: [
      {
        id: 'lewis-hamilton',
        name: 'Lewis',
        surname: 'Hamilton',
        number: 44,
        image: '/images/drivers/hamilton.png',
        country: 'United Kingdom',
        description:
          'Seven-time world champion bringing elite race craft, experience and title-winning mentality to Maranello.',
      },
      {
        id: 'charles-leclerc',
        name: 'Charles',
        surname: 'Leclerc',
        number: 16,
        image: '/images/drivers/leclerc.png',
        country: 'Monaco',
        description:
          'Explosive qualifying speed, emotional precision and fearless commitment through high-speed corners.',
      },
    ],
    stats: [
      { label: 'Wins', value: '245+', variant: 'red' },
      { label: 'Podiums', value: '820+', variant: 'yellow' },
      { label: 'Top Speed', value: '352.8', unit: 'km/h', variant: 'red' },
      {
        label: 'Fastest Pit Stop',
        value: '1.93',
        unit: 'sec',
        variant: 'yellow',
      },
    ],
    telemetry: [
      { label: 'Speed', value: 90 },
      { label: 'Tyre Life', value: 79 },
      { label: 'ERS', value: 86 },
      { label: 'Downforce', value: 91 },
    ],
    garageStatus: {
      tyreCompound: 'medium',
      raceMode: 'race',
      weather: {
        temperatureC: 27,
        condition: 'partly-cloudy',
      },
      pitStopTime: '2.08s',
    },
    quote: 'Passion, pressure and pure racing heritage.',
  },

  {
    slug: 'mclaren',
    name: 'McLaren Formula 1 Team',
    shortName: 'McLaren',
    subtitle: 'Papaya Momentum',
    description:
      'A sharp, modern racing team built around precision, confidence and one of the strongest young driver pairings on the grid.',
    logo: '/images/teams/mclaren-logo.png',
    fullLogo: '/images/teams/mclaren-logo.png',
    teamLink: 'https://www.mclaren.com/racing/formula-1/',
    heroPattern: '/images/patterns/mclaren-pattern.webp',
    theme: {
      primary: '#FF8000',
      secondary: '#47C7FC',
      accent: '#FFB000',
      background: '#050606',
      card: '#090D0F',
    },
    car: {
      name: 'MCL40',
      year: '2026 Challenger',
      image: '/images/cars/mclaren-car.jpg',
      specs: [
        { label: 'Top Speed', value: '355.1 km/h' },
        { label: 'Power Unit', value: 'Mercedes' },
        { label: 'Weight', value: '768 kg' },
        { label: 'Aero Balance', value: '56.9%' },
      ],
    },
    drivers: [
      {
        id: 'lando-norris',
        name: 'Lando',
        surname: 'Norris',
        number: 4,
        image: '/images/drivers/norris.png',
        country: 'United Kingdom',
        description:
          'Fast, creative and increasingly complete, with calm race management and elite qualifying pace.',
      },
      {
        id: 'oscar-piastri',
        name: 'Oscar',
        surname: 'Piastri',
        number: 81,
        image: '/images/drivers/piastri.png',
        country: 'Australia',
        description:
          'Precise, composed and highly efficient, combining clean execution with mature race intelligence.',
      },
    ],
    stats: [
      { label: 'Wins', value: '185+', variant: 'orange' },
      { label: 'Podiums', value: '520+', variant: 'blue' },
      { label: 'Top Speed', value: '355.1', unit: 'km/h', variant: 'orange' },
      {
        label: 'Fastest Pit Stop',
        value: '1.80',
        unit: 'sec',
        variant: 'blue',
      },
    ],
    telemetry: [
      { label: 'Speed', value: 94 },
      { label: 'Tyre Life', value: 83 },
      { label: 'ERS', value: 89 },
      { label: 'Downforce', value: 87 },
    ],
    garageStatus: {
      tyreCompound: 'hard',
      raceMode: 'push',
      weather: {
        temperatureC: 22,
        condition: 'drizzle',
      },
      pitStopTime: '2.01s',
    },
    quote: 'The future is papaya.',
  },
];
