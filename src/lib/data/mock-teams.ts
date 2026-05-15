export interface Team {
  id: string;
  slug: string;
  name: string;
  logo: string;
  banner: string;
  country: string;
  sport: string;
  founded: string;
  stadium: string;
  stats: {
    wins: number;
    draws: number;
    losses: number;
    goalsScored: number;
    goalsConceded: number;
  };
  roster: {
    id: string;
    name: string;
    position: string;
    number: number;
    photo: string;
    slug: string;
  }[];
}

export const MOCK_TEAMS: Team[] = [
  {
    id: '1',
    slug: 'man-city',
    name: 'Manchester City',
    logo: '⚽',
    banner: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200',
    country: 'United Kingdom',
    sport: 'Soccer',
    founded: '1880',
    stadium: 'Etihad Stadium',
    stats: {
      wins: 28,
      draws: 5,
      losses: 3,
      goalsScored: 94,
      goalsConceded: 33
    },
    roster: [
      { id: 'p1', name: 'Erling Haaland', position: 'Forward', number: 9, photo: '👤', slug: 'erling-haaland' },
      { id: 'p2', name: 'Kevin De Bruyne', position: 'Midfielder', number: 17, photo: '👤', slug: 'kevin-de-bruyne' },
      { id: 'p3', name: 'Phil Foden', position: 'Midfielder', number: 47, photo: '👤', slug: 'phil-foden' },
      { id: 'p4', name: 'Rodri', position: 'Midfielder', number: 16, photo: '👤', slug: 'rodri' },
    ]
  },
  {
    id: '2',
    slug: 'lakers',
    name: 'LA Lakers',
    logo: '🏀',
    banner: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200',
    country: 'USA',
    sport: 'Basketball',
    founded: '1947',
    stadium: 'Crypto.com Arena',
    stats: {
      wins: 47,
      draws: 0,
      losses: 35,
      goalsScored: 9500, // Points
      goalsConceded: 9300
    },
    roster: [
      { id: 'p5', name: 'LeBron James', position: 'Forward', number: 23, photo: '👤', slug: 'lebron-james' },
      { id: 'p6', name: 'Anthony Davis', position: 'Center', number: 3, photo: '👤', slug: 'anthony-davis' },
    ]
  }
];
