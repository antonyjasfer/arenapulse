import { describe, it, expect, vi } from 'vitest';
import { api } from './api';

describe('Tactical API Logic', () => {
  it('has methods for all tactical sectors', () => {
    expect(api.matches).toBeDefined();
    expect(api.articles).toBeDefined();
    expect(api.teams).toBeDefined();
    expect(api.players).toBeDefined();
    expect(api.user).toBeDefined();
  });

  it('provides fallback data in development mode', async () => {
    const matches = await api.matches.list();
    expect(matches.length).toBeGreaterThan(0);
    
    const articles = await api.articles.list();
    expect(articles.length).toBeGreaterThan(0);
    
    const teams = await api.teams.list();
    expect(teams.length).toBeGreaterThan(0);
  });

  it('handles user intelligence methods', async () => {
    expect(api.user.getFavorites).toBeDefined();
    const favs = await api.user.getFavorites();
    expect(Array.isArray(favs)).toBe(true);
  });

  it('handles slug-based retrieval', async () => {
    const team = await api.teams.get('real-madrid');
    expect(team).toBeDefined();
    expect(team.name).toBeDefined();
    
    const player = await api.players.get('lebron-james');
    expect(player).toBeDefined();
    expect(player.name).toBeDefined();
    
    const article = await api.articles.get('tactical-breakdown-ucl');
    expect(article).toBeDefined();
  });
});
