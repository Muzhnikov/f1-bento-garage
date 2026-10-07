import type { DriverProfile } from '@/types/driver';
import { teamsMock } from './teams.mock';

type ProfileDetails = Pick<
  DriverProfile,
  'born' | 'debut' | 'biography' | 'achievements' | 'circuit'
> & {
  career: Omit<DriverProfile['career'][number], 'image'>[];
  moments: Omit<DriverProfile['moments'][number], 'image'>[];
};
const details: Record<string, ProfileDetails> = {
  'max-verstappen': {
    born: '30 September 1997',
    debut: '2015 · Australia',
    biography:
      'From a teenage debut to championship-winning campaigns, Max built his racing identity around decisive overtakes, exceptional car control and relentless consistency.',
    achievements: { titles: 4, wins: 71, podiums: 133, poles: 48 },
    career: [
      {
        period: '2015–2016',
        team: 'Toro Rosso',
        description: 'A fearless arrival on the Formula 1 grid.',
      },
      {
        period: '2016–2020',
        team: 'Red Bull Racing',
        description: 'A first victory on his team debut in Spain.',
      },
      {
        period: '2021–present',
        team: 'Red Bull Racing',
        description:
          'Championship campaigns and a new standard of consistency.',
      },
    ],
    circuit: {
      name: 'Zandvoort',
      asset: 'netherlands',
      image: 'netherlands',
      description: 'Banked corners. A sea of orange. Racing at home.',
    },
    moments: [
      {
        year: '2016',
        title: 'An instant breakthrough',
        description: 'A first Grand Prix win in Barcelona.',
      },
      {
        year: '2021',
        title: 'The championship chapter',
        description: 'A season-long battle reaches its finale in Abu Dhabi.',
      },
    ],
  },
  'isack-hadjar': {
    born: '28 September 2004',
    debut: '2025 · Australia',
    biography:
      'A determined graduate of the junior categories, Isack combines sharp reactions with an attacking approach. His career is a story of rapid development and taking the next opportunity.',
    achievements: { titles: 0, wins: 0, podiums: 2, poles: 0 },
    career: [
      {
        period: '2023–2024',
        team: 'Formula 2',
        description: 'Learning, winning and fighting at the front.',
      },
      {
        period: '2025',
        team: 'Racing Bulls',
        description: 'The first chapter in Formula 1.',
      },
      {
        period: '2026',
        team: 'Red Bull Racing',
        description: 'A new challenge at the front of the grid.',
      },
    ],
    circuit: {
      name: 'Zandvoort',
      asset: 'netherlands',
      image: 'netherlands',
      description: 'A flowing circuit that rewards confidence and commitment.',
    },
    moments: [
      {
        year: '2024',
        title: 'Making his case',
        description: 'A breakthrough campaign in the junior ranks.',
      },
      {
        year: '2025',
        title: 'Joining the grid',
        description: 'A new generation takes its place in Formula 1.',
      },
    ],
  },
  'lewis-hamilton': {
    born: '7 January 1985',
    debut: '2007 · Australia',
    biography:
      'A career defined by speed, reinvention and championship success. From an extraordinary rookie season to a new chapter in red, Lewis brings experience and race craft to every weekend.',
    achievements: { titles: 7, wins: 106, podiums: 207, poles: 104 },
    career: [
      {
        period: '2007–2012',
        team: 'McLaren',
        description: 'A spectacular debut and a first world championship.',
      },
      {
        period: '2013–2024',
        team: 'Mercedes',
        description: 'A record-setting partnership across twelve seasons.',
      },
      {
        period: '2025–present',
        team: 'Ferrari',
        description: 'A new chapter in Maranello.',
      },
    ],
    circuit: {
      name: 'Silverstone',
      asset: 'great-britain',
      image: 'great-britain',
      description:
        'High-speed commitment, home support and unforgettable wins.',
    },
    moments: [
      {
        year: '2008',
        title: 'Until the final corner',
        description: 'A first world championship decided in Brazil.',
      },
      {
        year: '2024',
        title: 'Home, again',
        description: 'An emotional return to the top step at Silverstone.',
      },
    ],
  },
  'charles-leclerc': {
    born: '16 October 1997',
    debut: '2018 · Australia',
    biography:
      'Raised in Monaco, Charles turned a childhood ambition into a Ferrari seat. His precision over a single lap and commitment through fast corners shape his unmistakable driving style.',
    achievements: { titles: 0, wins: 9, podiums: 54, poles: 27 },
    career: [
      {
        period: '2017',
        team: 'Formula 2',
        description: 'A title-winning campaign on the road to F1.',
      },
      {
        period: '2018',
        team: 'Sauber',
        description: 'A rookie season that made the paddock take notice.',
      },
      {
        period: '2019–present',
        team: 'Ferrari',
        description: 'Carrying the hopes of the tifosi.',
      },
    ],
    circuit: {
      name: 'Monaco',
      asset: 'monaco',
      image: 'monaco',
      description:
        'Familiar streets. Millimetres of precision. A home like no other.',
    },
    moments: [
      {
        year: '2019',
        title: 'A win for the tifosi',
        description: 'Ferrari celebrates on home soil at Monza.',
      },
      {
        year: '2024',
        title: 'The homecoming',
        description: 'A long-awaited victory on the streets of Monaco.',
      },
    ],
  },
  'lando-norris': {
    born: '13 November 1999',
    debut: '2019 · Australia',
    biography:
      'Lando grew with McLaren from a promising rookie into a race winner. Creative race craft and an increasingly complete approach make him a central part of the papaya story.',
    achievements: { titles: 1, wins: 13, podiums: 49, poles: 19 },
    career: [
      {
        period: '2018',
        team: 'Formula 2',
        description: 'A final step before the Formula 1 grid.',
      },
      {
        period: '2019–2023',
        team: 'McLaren',
        description: 'Building confidence and collecting podiums.',
      },
      {
        period: '2024–present',
        team: 'McLaren',
        description: 'Turning front-running pace into victories.',
      },
    ],
    circuit: {
      name: 'Silverstone',
      asset: 'great-britain',
      image: 'great-britain',
      description: 'Fast changes of direction and the energy of a home crowd.',
    },
    moments: [
      {
        year: '2024',
        title: 'That first victory',
        description: 'A breakthrough weekend in Miami.',
      },
      {
        year: '2024',
        title: 'Under the lights',
        description: 'A commanding performance in Singapore.',
      },
    ],
  },
  'oscar-piastri': {
    born: '6 April 2001',
    debut: '2023 · Bahrain',
    biography:
      'Calm under pressure and precise in execution, Oscar arrived with an exceptional junior record. His measured approach quickly translated into podiums and race wins with McLaren.',
    achievements: { titles: 0, wins: 9, podiums: 28, poles: 6 },
    career: [
      {
        period: '2020–2021',
        team: 'Formula 3 / Formula 2',
        description: 'Consecutive championships in the junior categories.',
      },
      {
        period: '2022',
        team: 'Reserve driver',
        description: 'Preparation for the next step.',
      },
      {
        period: '2023–present',
        team: 'McLaren',
        description: 'From rookie promise to Grand Prix winner.',
      },
    ],
    circuit: {
      name: 'Albert Park',
      asset: 'australia',
      image: 'australia',
      description: 'A home race through the flowing streets of Melbourne.',
    },
    moments: [
      {
        year: '2024',
        title: 'The first of many',
        description: 'A maiden Grand Prix victory in Hungary.',
      },
      {
        year: '2024',
        title: 'Composure in Baku',
        description: 'Precision and defence on a demanding street circuit.',
      },
    ],
  },
};

const rounds = [
  'AUS',
  'CHN',
  'JPN',
  'MIA',
  'CAN',
  'MON',
  'CAT',
  'AUT',
  'GBR',
  'BEL',
  'HUN',
  'NED',
  'ITA',
  'MAD',
];

type SeasonResults = {
  points: readonly number[];
  finishes: readonly number[];
};

// Weekend totals include sprint points. A value of 20 represents a DNF/DNS in
// the numeric chart used by the profile page.
const seasonResults: Record<string, SeasonResults> = {
  'max-verstappen': {
    points: [8, 0, 4, 14, 17, 0, 12, 18, 3, 15, 18, 3, 15, 18],
    finishes: [6, 20, 8, 5, 3, 20, 4, 2, 20, 3, 2, 20, 3, 2],
  },
  'isack-hadjar': {
    points: [0, 4, 0, 0, 10, 15, 8, 8, 10, 8, 8, 0, 0, 0],
    finishes: [20, 8, 12, 20, 5, 3, 6, 6, 5, 6, 6, 20, 20, 20],
  },
  'lewis-hamilton': {
    points: [12, 21, 8, 10, 21, 18, 25, 10, 22, 12, 10, 14, 8, 0],
    finishes: [4, 3, 6, 6, 2, 2, 1, 5, 3, 4, 5, 4, 6, 20],
  },
  'charles-leclerc': {
    points: [15, 19, 15, 10, 16, 0, 0, 4, 29, 18, 12, 17, 0, 12],
    finishes: [3, 4, 3, 8, 4, 20, 20, 8, 1, 2, 4, 5, 20, 4],
  },
  'lando-norris': {
    points: [10, 5, 10, 26, 7, 0, 15, 6, 18, 6, 25, 31, 12, 15],
    finishes: [5, 20, 5, 2, 20, 20, 3, 7, 4, 7, 1, 1, 4, 3],
  },
  'oscar-piastri': {
    points: [0, 3, 18, 22, 5, 12, 10, 12, 2, 10, 0, 12, 10, 4],
    finishes: [20, 20, 2, 3, 11, 4, 5, 4, 11, 5, 20, 6, 5, 8],
  },
};

export const driversMock: DriverProfile[] = teamsMock.flatMap(
  (team, teamIndex) =>
    team.drivers.map((driver, driverIndex) => {
      const profile = details[driver.id];
      if (!profile)
        throw new Error(`Missing driver profile fixture: ${driver.id}`);
      const season = seasonResults[driver.id];
      if (!season)
        throw new Error(`Missing driver season fixture: ${driver.id}`);
      return {
        ...driver,
        ...profile,
        career: profile.career.map((era, index) => ({
          ...era,
          image: `/images/drivers/career/${driver.id}/${String(index + 1).padStart(2, '0')}.webp`,
        })),
        moments: profile.moments.map((moment, index) => ({
          ...moment,
          image: `/images/drivers/moments/${driver.id}/${String(index + 1).padStart(2, '0')}.webp`,
        })),
        team: {
          slug: team.slug,
          name: team.shortName,
          color: team.theme.primary,
          logo: team.fullLogo,
          car: team.car.image,
        },
        results: rounds.map((round, index) => ({
          round,
          finish: season.finishes[index] ?? 20,
          qualifying: ((index * 3 + teamIndex * 2 + driverIndex * 5) % 14) + 1,
          points: season.points[index] ?? 0,
        })),
      };
    }),
);
