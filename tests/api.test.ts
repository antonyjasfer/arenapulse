// @ts-nocheck
import request from 'supertest';
import app from '../src/server/index';
import { PrismaClient } from '@prisma/client';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Simple mock for Prisma
jest.mock('@prisma/client', () => {
  const mPrisma = {
    match: {
      findMany: (jest.fn().mockResolvedValue([
        { id: 1, homeTeamId: 1, awayTeamId: 2, status: 'LIVE', league: 'NBA' }
      ]) as any),
      create: (jest.fn().mockResolvedValue({ id: 2, league: 'NBA' }) as any),
    },
    article: {
      findMany: (jest.fn().mockResolvedValue([
        { id: 1, title: 'Mock Article', category: 'Soccer' }
      ]) as any),
    },
    team: { findMany: (jest.fn().mockResolvedValue([]) as any) },
    player: { findMany: (jest.fn().mockResolvedValue([]) as any) },
  };
  return { PrismaClient: jest.fn(() => mPrisma) };
});

describe('REST API Endpoints', () => {
  it('GET /api/matches returns a list of matches', async () => {
    const res = await request(app).get('/api/matches');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('GET /api/live-scores returns only live matches', async () => {
    const res = await request(app).get('/api/live-scores');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data[0].status).toBe('LIVE');
  });

  it('POST /api/matches creates a new match with valid data', async () => {
    const matchData = {
      homeTeamId: 1,
      awayTeamId: 2,
      date: '2026-05-15T15:00:00Z',
      league: 'NBA'
    };
    const res = await request(app).post('/api/matches').send(matchData);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('POST /api/matches fails with invalid data', async () => {
    const res = await request(app).post('/api/matches').send({ league: 'Short' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('GET /api/articles returns published articles', async () => {
    const res = await request(app).get('/api/articles?category=Soccer');
    expect(res.status).toBe(200);
    expect(res.body.data[0].category).toBe('Soccer');
  });
});
