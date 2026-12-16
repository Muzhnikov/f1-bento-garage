import type { DriverProfile, DriverResult } from '@/types/driver';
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
    achievements: { titles: 4, wins: 76, podiums: 141, poles: 51 },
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
    achievements: { titles: 0, wins: 0, podiums: 4, poles: 1 },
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
    achievements: { titles: 7, wins: 106, podiums: 209, poles: 105 },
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
    achievements: { titles: 0, wins: 9, podiums: 56, poles: 27 },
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
    achievements: { titles: 1, wins: 14, podiums: 51, poles: 20 },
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
    achievements: { titles: 0, wins: 9, podiums: 31, poles: 6 },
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
  'AZE',
  'BHR',
  'SGP',
  'USA',
  'MEX',
  'BRA',
  'LVG',
  'QAT',
  'ABU',
] as const;

type Weekend = [
  points: number,
  finish: DriverResult['finish'],
  qualifying: DriverResult['qualifying'],
];

// Weekend points include sprints. A dash means no classified result.
const seasonResults: Record<
  string,
  Record<(typeof rounds)[number], Weekend>
> = {
  'max-verstappen': {
    AUS: [8, 6, '—'],
    CHN: [0, 'DNF', 8],
    JPN: [4, 8, 11],
    MIA: [14, 5, 2],
    CAN: [17, 3, 6],
    MON: [0, 'DNF', 2],
    CAT: [12, 4, 5],
    AUT: [18, 2, 5],
    GBR: [3, 'DNF', 7],
    BEL: [15, 3, 2],
    HUN: [18, 2, 6],
    NED: [3, 'DNF', 7],
    ITA: [15, 3, 6],
    MAD: [18, 2, 3],
    AZE: [18, 2, 8],
    BHR: [25, 1, 1],
    SGP: [33, 1, 1],
    USA: [15, 3, 2],
    MEX: [25, 1, 4],
    BRA: [18, 2, 16],
    LVG: [25, 1, 2],
    QAT: [12, 4, 6],
    ABU: [25, 1, 4],
  },
  'isack-hadjar': {
    AUS: [0, 'DNF', 3],
    CHN: [4, 8, 9],
    JPN: [0, 12, 8],
    MIA: [0, 'DNF', 'DQ'],
    CAN: [10, 5, 7],
    MON: [15, 3, 5],
    CAT: [8, 6, 6],
    AUT: [8, 6, 8],
    GBR: [10, 5, 5],
    BEL: [8, 6, 10],
    HUN: [8, 6, 8],
    NED: [0, '—', '—'],
    ITA: [0, '—', '—'],
    MAD: [0, '—', '—'],
    AZE: [15, 3, 4],
    BHR: [10, 5, 3],
    SGP: [1, 10, 'RT'],
    USA: [8, 6, 3],
    MEX: [2, 9, 7],
    BRA: [15, 3, 7],
    LVG: [0, 15, 5],
    QAT: [4, 8, 5],
    ABU: [4, 8, 1],
  },
  'lewis-hamilton': {
    AUS: [12, 4, 7],
    CHN: [21, 3, 3],
    JPN: [8, 6, 6],
    MIA: [10, 6, 6],
    CAN: [21, 2, 5],
    MON: [18, 2, 3],
    CAT: [25, 1, 2],
    AUT: [10, 5, 3],
    GBR: [22, 3, 3],
    BEL: [12, 4, 6],
    HUN: [10, 5, 2],
    NED: [14, 4, 5],
    ITA: [8, 6, 5],
    MAD: [0, 'DNF', 4],
    AZE: [8, 6, 6],
    BHR: [15, 3, 2],
    SGP: [15, 6, 3],
    USA: [12, 4, 5],
    MEX: [18, 2, 1],
    BRA: [2, 9, 11],
    LVG: [6, 7, 12],
    QAT: [8, 6, 9],
    ABU: [8, 6, 6],
  },
  'charles-leclerc': {
    AUS: [15, 3, 4],
    CHN: [19, 4, 4],
    JPN: [15, 3, 4],
    MIA: [10, 8, 3],
    CAN: [16, 4, 8],
    MON: [0, 'DNF', 4],
    CAT: [0, 'DNF', 10],
    AUT: [4, 8, 2],
    GBR: [29, 1, 2],
    BEL: [18, 2, 5],
    HUN: [12, 4, 3],
    NED: [17, 5, 6],
    ITA: [0, 'DNF', 4],
    MAD: [12, 4, 5],
    AZE: [12, 4, 2],
    BHR: [12, 4, 5],
    SGP: [24, 2, 2],
    USA: [18, 2, 4],
    MEX: [12, 4, 3],
    BRA: [4, 8, 4],
    LVG: [1, 10, 11],
    QAT: [6, 7, 7],
    ABU: [6, 7, 8],
  },
  'lando-norris': {
    AUS: [10, 5, 6],
    CHN: [5, 'DNS', 6],
    JPN: [10, 5, 5],
    MIA: [26, 2, 4],
    CAN: [7, 'DNF', 3],
    MON: [0, 'DNF', 8],
    CAT: [15, 3, 4],
    AUT: [6, 7, 6],
    GBR: [18, 4, 6],
    BEL: [6, 7, 3],
    HUN: [25, 1, 1],
    NED: [31, 1, 1],
    ITA: [12, 4, 9],
    MAD: [15, 3, 1],
    AZE: [0, 'DNF', 5],
    BHR: [2, 9, 6],
    SGP: [13, 4, 5],
    USA: [10, 5, 8],
    MEX: [10, 5, 6],
    BRA: [25, 1, 1],
    LVG: [18, 2, 4],
    QAT: [10, 5, 3],
    ABU: [10, 5, 7],
  },
  'oscar-piastri': {
    AUS: [0, 'DNS', 5],
    CHN: [3, 'DNS', 5],
    JPN: [18, 2, 3],
    MIA: [22, 3, 7],
    CAN: [5, 11, 4],
    MON: [12, 4, 7],
    CAT: [10, 5, 7],
    AUT: [12, 4, 7],
    GBR: [2, 11, 8],
    BEL: [10, 5, 7],
    HUN: [0, 'DNF', 5],
    NED: [12, 6, 4],
    ITA: [10, 5, 3],
    MAD: [4, 8, 7],
    AZE: [0, 13, 3],
    BHR: [8, 6, 7],
    SGP: [10, 5, 7],
    USA: [6, 7, 7],
    MEX: [0, 13, 12],
    BRA: [8, 6, 12],
    LVG: [15, 3, 7],
    QAT: [15, 3, 4],
    ABU: [18, 2, 5],
  },
};

export const driversMock: DriverProfile[] = teamsMock.flatMap((team) =>
  team.drivers.map((driver) => {
    const profile = details[driver.id];
    if (!profile)
      throw new Error(`Missing driver profile fixture: ${driver.id}`);
    const season = seasonResults[driver.id];
    if (!season) throw new Error(`Missing driver season fixture: ${driver.id}`);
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
      results: rounds.map((round) => {
        const [points, finish, qualifying] = season[round];
        return { round, points, finish, qualifying };
      }),
    };
  }),
);
