import { render, screen, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { LoadingScreen } from '../src/components/loading-screen';
import React from 'react';

describe('LoadingScreen Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  it('renders the branding text and progress bar', () => {
    render(<LoadingScreen onComplete={() => {}} />);
    expect(screen.getByText('ARENAPULSE')).toBeInTheDocument();
    expect(screen.getByText(/Syncing Performance/i)).toBeInTheDocument();
  });

  it('progresses to 100% and calls onComplete', async () => {
    const onComplete = vi.fn();
    render(<LoadingScreen onComplete={onComplete} />);

    // Advance time by 2.5 seconds
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    // Advance a bit more for the buffer and timeout
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    await waitFor(() => {
      expect(onComplete).toHaveBeenCalled();
    });
  });

  it('skips loading if user visited within 24 hours', () => {
    const onComplete = vi.fn();
    const now = new Date().getTime();
    localStorage.setItem('lastArenaVisit', now.toString());

    render(<LoadingScreen onComplete={onComplete} />);
    
    expect(onComplete).toHaveBeenCalled();
  });

  it('does not skip if last visit was more than 24 hours ago', () => {
    const onComplete = vi.fn();
    const longAgo = new Date().getTime() - (25 * 60 * 60 * 1000);
    localStorage.setItem('lastArenaVisit', longAgo.toString());

    render(<LoadingScreen onComplete={onComplete} />);
    
    expect(onComplete).not.toHaveBeenCalled();
    expect(screen.getByText('ARENAPULSE')).toBeInTheDocument();
  });
});
