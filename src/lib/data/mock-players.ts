export interface Player {
  id: string;
  slug: string;
  name: string;
  photo: string;
  team: string;
  teamLogo: string;
  position: string;
  number: number;
  country: string;
  age: number;
  bio: string;
  attributes: {
    pace: number;
    shooting: number;
    passing: number;
    defense: number;
    physical: number;
    dribbling: number;
  };
  timeline: {
    year: string;
    event: string;
    description: string;
    type: 'transfer' | 'achievement' | 'milestone';
  }[];
}

export const MOCK_PLAYERS: Player[] = [
  {
    id: 'p1',
    slug: 'erling-haaland',
    name: 'Erling Haaland',
    photo: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&q=80&w=600',
    team: 'Manchester City',
    teamLogo: '⚽',
    position: 'Forward',
    number: 9,
    country: 'Norway',
    age: 25,
    bio: 'Widely considered one of the best players in the world, Haaland is known for his speed, strength, and clinical finishing inside the box.',
    attributes: {
      pace: 94,
      shooting: 96,
      passing: 75,
      defense: 45,
      physical: 92,
      dribbling: 84
    },
    timeline: [
      { year: '2022', event: 'Joined Man City', description: 'Transferred from Borussia Dortmund for a record fee.', type: 'transfer' },
      { year: '2023', event: 'Treble Winner', description: 'Won the Premier League, FA Cup, and Champions League in his debut season.', type: 'achievement' },
      { year: '2023', event: 'Golden Boot', description: 'Broke the Premier League single-season scoring record with 36 goals.', type: 'achievement' },
      { year: '2024', event: '100th Goal', description: 'Became the fastest player to reach 100 goals for a single club in the modern era.', type: 'milestone' },
    ]
  },
  {
    id: 'p5',
    slug: 'lebron-james',
    name: 'LeBron James',
    photo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=600',
    team: 'LA Lakers',
    teamLogo: '🏀',
    position: 'Forward',
    number: 23,
    country: 'USA',
    age: 41,
    bio: 'The "King" of basketball. A four-time NBA champion and the league\'s all-time leading scorer, his longevity and basketball IQ are unparalleled.',
    attributes: {
      pace: 85,
      shooting: 88,
      passing: 95,
      defense: 80,
      physical: 90,
      dribbling: 89
    },
    timeline: [
      { year: '2003', event: 'NBA Draft', description: 'Selected #1 overall by the Cleveland Cavaliers.', type: 'milestone' },
      { year: '2012', event: 'First Championship', description: 'Won his first NBA title with the Miami Heat.', type: 'achievement' },
      { year: '2016', event: 'Cleveland Homecoming', description: 'Led the Cavaliers to a historic 3-1 comeback title win.', type: 'achievement' },
      { year: '2018', event: 'Joined Lakers', description: 'Signed as a free agent to bring the Showtime back to LA.', type: 'transfer' },
      { year: '2023', event: 'All-Time Scorer', description: 'Surpassed Kareem Abdul-Jabbar as the NBA\'s all-time leading scorer.', type: 'milestone' },
    ]
  }
];
