export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  readTime: string;
  date: string;
}

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'f1-carbon-neutrality-2030',
    title: 'The Future of Formula 1: Carbon Neutrality by 2030',
    excerpt: 'How the pinnacle of motorsport is redefining sustainability without losing its legendary performance edge.',
    content: `
      <p>Formula 1 has long been the experimental lab for automotive technology. From kinetic energy recovery systems to the most efficient internal combustion engines ever built, the sport has always pushed the boundaries. Now, it faces its greatest challenge: becoming Net Zero Carbon by 2030.</p>
      <p>This ambitious goal isn't just about the cars on the track. While the power units themselves will move to 100% sustainable fuels by 2026, the real challenge lies in the logistics. Moving ten teams, thousands of staff, and tons of equipment around the globe accounts for a significant portion of the sport's footprint.</p>
      <blockquote>"Our commitment to sustainability is absolute. We are not just changing the fuel; we are changing the entire ecosystem of racing." - Stefano Domenicali</blockquote>
      <p>The roadmap includes regionalizing the race calendar to reduce travel distances, moving to renewable energy at all circuits, and implementing a zero-single-use-plastic policy. For fans, the change will be invisible in terms of speed and sound, but the impact on the planet will be profound.</p>
    `,
    category: 'Innovation',
    coverImage: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Julian Vance',
      role: 'Tech Editor',
      avatar: 'https://i.pravatar.cc/150?u=julian',
      bio: 'Julian has covered motorsport technology for over a decade, focusing on the intersection of speed and sustainability.'
    },
    readTime: '6 min',
    date: 'May 15, 2026'
  },
  {
    id: '2',
    slug: 'nba-draft-analysis-2026',
    title: 'NBA Draft Analysis: The Next Global Superstars',
    excerpt: 'A deep dive into the top prospects who are ready to take the league by storm this coming season.',
    content: `
      <p>The 2026 NBA Draft class is being hailed as the most diverse and talented in recent history. With a heavy influx of international talent, the league is truly becoming a global stage.</p>
      <p>Topping every scout's list is the 7-foot-2 prodigy from France, whose wingspan and shooting touch have drawn comparisons to a hybrid of Kevin Durant and Victor Wembanyama.</p>
      <p>But the depth of this class goes beyond the top pick. We're seeing defensive anchors from Australia, explosive guards from the G-League Ignite, and highly polished playmakers from the NCAA.</p>
    `,
    category: 'Basketball',
    coverImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Sarah Chen',
      role: 'Lead Analyst',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      bio: 'Sarah is a former pro player turned analyst, known for her ability to spot raw talent before it hits the mainstream.'
    },
    readTime: '8 min',
    date: 'May 14, 2026'
  },
  {
    id: '3',
    slug: 'champions-league-semi-finals',
    title: 'Champions League: The Tactical Battle for Europe',
    excerpt: 'Analyzing the chess match between the world\'s top managers as they head into the semi-finals.',
    content: '<p>The Champions League semi-finals are set, and the matchups promise a masterclass in tactical innovation...</p>',
    category: 'Soccer',
    coverImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Marco Rossi',
      role: 'Senior Writer',
      avatar: 'https://i.pravatar.cc/150?u=marco',
      bio: 'Marco brings a European perspective to global soccer, specializing in tactical breakdowns and transfer news.'
    },
    readTime: '5 min',
    date: 'May 13, 2026'
  },
  {
    id: '4',
    slug: 'nfl-offseason-winners-losers',
    title: 'NFL Offseason: Winners and Losers of the Free Agency',
    excerpt: 'Which teams positioned themselves for a Super Bowl run, and who left their fans wanting more?',
    content: '<p>The dust has settled on the primary free agency period, and some teams have emerged as clear winners...</p>',
    category: 'Football',
    coverImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Derrick Hunt',
      role: 'NFL Insider',
      avatar: 'https://i.pravatar.cc/150?u=derrick',
      bio: 'Derrick has his pulse on every locker room in the league, bringing you the news before it breaks.'
    },
    readTime: '10 min',
    date: 'May 12, 2026'
  },
  {
    id: '5',
    slug: 'tennis-new-era-rivalries',
    title: 'Tennis: The New Era of Grand Slam Rivalries',
    excerpt: 'With the legends retiring, a new generation is creating epic battles on the clay and grass.',
    content: '<p>Tennis is undergoing its most significant transition in twenty years...</p>',
    category: 'Tennis',
    coverImage: 'https://images.unsplash.com/photo-1595435066359-e1a04b1d96c3?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Julian Vance',
      role: 'Tech Editor',
      avatar: 'https://i.pravatar.cc/150?u=julian',
      bio: 'Julian covers various sports with a focus on peak human performance.'
    },
    readTime: '7 min',
    date: 'May 11, 2026'
  },
  {
    id: '6',
    slug: 'e-sports-olympic-debut',
    title: 'E-Sports: The Road to the First Olympic Recognition',
    excerpt: 'The digital arena meets the ancient games. What does this mean for the future of competition?',
    content: '<p>E-Sports has officially entered the Olympic conversation in a way that can no longer be ignored...</p>',
    category: 'Gaming',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Sarah Chen',
      role: 'Lead Analyst',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      bio: 'Sarah tracks the evolution of competitive gaming and its cultural impact.'
    },
    readTime: '6 min',
    date: 'May 10, 2026'
  },
  {
    id: '7',
    slug: 'marathon-breaking-the-2-hour-barrier',
    title: 'The Science of Breaking the 2-Hour Marathon Barrier',
    excerpt: 'Nutrition, shoe tech, and pacing strategy: How human biology is being hacked for speed.',
    content: '<p>The sub-two-hour marathon was once thought impossible. Now, it\'s a matter of when, not if...</p>',
    category: 'Athletics',
    coverImage: 'https://images.unsplash.com/photo-1452621933871-dd6d0ee14a58?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Julian Vance',
      role: 'Tech Editor',
      avatar: 'https://i.pravatar.cc/150?u=julian',
      bio: 'Julian covers peak performance and biomechanics.'
    },
    readTime: '9 min',
    date: 'May 09, 2026'
  },
  {
    id: '8',
    slug: 'golf-tech-revolution',
    title: 'Golf: The High-Tech Revolution in the Fairway',
    excerpt: 'From AI-driven swing analysis to smart balls, the game of golf is getting a digital makeover.',
    content: '<p>Golf has always been a game of precision, but new technology is taking that to another level...</p>',
    category: 'Innovation',
    coverImage: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80&w=1200',
    author: {
      name: 'Marco Rossi',
      role: 'Senior Writer',
      avatar: 'https://i.pravatar.cc/150?u=marco',
      bio: 'Marco explores how tradition meets technology in the world of sports.'
    },
    readTime: '5 min',
    date: 'May 08, 2026'
  },
];
