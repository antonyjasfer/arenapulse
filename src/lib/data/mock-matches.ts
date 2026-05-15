export interface Match {
  id: string;
  sport: 'Soccer' | 'Basketball' | 'F1' | 'Football';
  league: string;
  homeTeam: {
    name: string;
    logo: string;
    score: number | string;
  };
  awayTeam: {
    name: string;
    logo: string;
    score: number | string;
  };
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  time: string;
  date: string;
  venue: string;
}

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    sport: 'Soccer',
    league: 'Premier League',
    homeTeam: { name: 'Man City', logo: '⚽', score: 2 },
    awayTeam: { name: 'Arsenal', logo: '⚽', score: 1 },
    status: 'LIVE',
    time: "65'",
    date: '2026-05-15',
    venue: 'Etihad Stadium',
  },
  {
    id: '2',
    sport: 'Basketball',
    league: 'NBA',
    homeTeam: { name: 'Lakers', logo: '🏀', score: 112 },
    awayTeam: { name: 'Warriors', logo: '🏀', score: 108 },
    status: 'LIVE',
    time: "4Q 2:15",
    date: '2026-05-15',
    venue: 'Crypto.com Arena',
  },
  {
    id: '3',
    sport: 'F1',
    league: 'Monaco GP',
    homeTeam: { name: 'Red Bull', logo: '🏎️', score: 'P1' },
    awayTeam: { name: 'Ferrari', logo: '🏎️', score: 'P2' },
    status: 'LIVE',
    time: "LAP 42/78",
    date: '2026-05-15',
    venue: 'Circuit de Monaco',
  },
  {
    id: '4',
    sport: 'Soccer',
    league: 'La Liga',
    homeTeam: { name: 'Real Madrid', logo: '⚽', score: 0 },
    awayTeam: { name: 'Barcelona', logo: '⚽', score: 0 },
    status: 'UPCOMING',
    time: "20:00",
    date: '2026-05-15',
    venue: 'Santiago Bernabéu',
  },
  {
    id: '5',
    sport: 'Football',
    league: 'NFL',
    homeTeam: { name: 'Chiefs', logo: '🏈', score: 24 },
    awayTeam: { name: 'Eagles', logo: '🏈', score: 21 },
    status: 'FINISHED',
    time: "FINAL",
    date: '2026-05-14',
    venue: 'Arrowhead Stadium',
  },
  {
    id: '6',
    sport: 'Soccer',
    league: 'Champions League',
    homeTeam: { name: 'Bayern', logo: '⚽', score: 3 },
    awayTeam: { name: 'PSG', logo: '⚽', score: 1 },
    status: 'FINISHED',
    time: "FINAL",
    date: '2026-05-14',
    venue: 'Allianz Arena',
  },
  {
    id: '7',
    sport: 'Basketball',
    league: 'EuroLeague',
    homeTeam: { name: 'Real Madrid', logo: '🏀', score: 88 },
    awayTeam: { name: 'Olympiacos', logo: '🏀', score: 82 },
    status: 'FINISHED',
    time: "FINAL",
    date: '2026-05-14',
    venue: 'WiZink Center',
  },
  {
    id: '8',
    sport: 'Soccer',
    league: 'Serie A',
    homeTeam: { name: 'Inter Milan', logo: '⚽', score: 0 },
    awayTeam: { name: 'AC Milan', logo: '⚽', score: 0 },
    status: 'UPCOMING',
    time: "15:30",
    date: '2026-05-16',
    venue: 'San Siro',
  },
  {
    id: '9',
    sport: 'Soccer',
    league: 'Premier League',
    homeTeam: { name: 'Liverpool', logo: '⚽', score: 2 },
    awayTeam: { name: 'Chelsea', logo: '⚽', score: 2 },
    status: 'LIVE',
    time: "88'",
    date: '2026-05-15',
    venue: 'Anfield',
  },
  {
    id: '10',
    sport: 'Basketball',
    league: 'NBA',
    homeTeam: { name: 'Celtics', logo: '🏀', score: 105 },
    awayTeam: { name: 'Heat', logo: '🏀', score: 102 },
    status: 'LIVE',
    time: "3Q 1:10",
    date: '2026-05-15',
    venue: 'TD Garden',
  },
  {
    id: '11',
    sport: 'F1',
    league: 'Spanish GP',
    homeTeam: { name: 'Mercedes', logo: '🏎️', score: 'P3' },
    awayTeam: { name: 'McLaren', logo: '🏎️', score: 'P4' },
    status: 'UPCOMING',
    time: "14:00",
    date: '2026-05-22',
    venue: 'Circuit de Barcelona-Catalunya',
  },
  {
    id: '12',
    sport: 'Soccer',
    league: 'MLS',
    homeTeam: { name: 'Inter Miami', logo: '⚽', score: 4 },
    awayTeam: { name: 'LA Galaxy', logo: '⚽', score: 1 },
    status: 'FINISHED',
    time: "FINAL",
    date: '2026-05-14',
    venue: 'Chase Stadium',
  },
];
