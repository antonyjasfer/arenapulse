import { MOCK_MATCHES } from './data/mock-matches';
import { MOCK_ARTICLES } from './data/mock-articles';
import { MOCK_TEAMS } from './data/mock-teams';
import { MOCK_PLAYERS } from './data/mock-players';

const API_BASE_URL = 'http://localhost:3001/api';
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const IS_DEV = import.meta.env.DEV;

async function fetcher<T>(endpoint: string, fallback: T): Promise<T> {
  if (IS_DEV) {
    // Optional: simulate network delay in dev
    // await new Promise(resolve => setTimeout(resolve, 800));
    // return fallback;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const result = await response.json();
    return result.success ? result.data : fallback;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    return fallback;
  }
}

export const api = {
  matches: {
    list: (params?: any) => fetcher('/matches', MOCK_MATCHES),
    live: () => fetcher('/live-scores', MOCK_MATCHES.filter(m => m.status === 'LIVE')),
    get: (id: string) => fetcher(`/matches/${id}`, MOCK_MATCHES[0]),
  },
  articles: {
    list: (params?: any) => fetcher('/articles', MOCK_ARTICLES),
    get: (slug: string) => fetcher(`/articles/${slug}`, MOCK_ARTICLES.find(a => a.slug === slug) || MOCK_ARTICLES[0]),
  },
  teams: {
    list: () => fetcher('/teams', MOCK_TEAMS),
    get: (slug: string) => fetcher(`/teams/${slug}`, MOCK_TEAMS.find(t => t.slug === slug) || MOCK_TEAMS[0]),
  },
  players: {
    list: () => fetcher('/players', MOCK_PLAYERS),
    get: (slug: string) => fetcher(`/players/${slug}`, MOCK_PLAYERS.find(p => p.slug === slug) || MOCK_PLAYERS[0]),
  },
  user: {
    getFavorites: () => fetcher('/user/favorites', []),
    addFavorite: (data: { teamId?: string, playerId?: string }) => {
      const token = JSON.parse(localStorage.getItem('arenapulse_session') || '{}').token;
      return fetch(`${API_BASE_URL}/user/favorites`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },
    removeFavorite: (id: string) => {
      const token = JSON.parse(localStorage.getItem('arenapulse_session') || '{}').token;
      return fetch(`${API_BASE_URL}/user/favorites/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(res => res.json());
    }
  }
};
