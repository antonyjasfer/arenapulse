import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { LoginModal } from '../src/components/auth/login-modal';
import React from 'react';

// Mock component to test hook
const AuthStatus = () => {
  const { user, logout } = useAuth();
  return (
    <div>
      <span data-testid="user-status">{user ? `In: ${user.role}` : 'Out'}</span>
      <button onClick={logout} data-testid="logout-btn">Logout</button>
    </div>
  );
};

describe('Authentication Flow', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('initially has no user', () => {
    render(
      <AuthProvider>
        <AuthStatus />
      </AuthProvider>
    );
    expect(screen.getByTestId('user-status')).toHaveTextContent('Out');
  });

  it('successfully logs in as admin', async () => {
    const onClose = vi.fn();
    render(
      <AuthProvider>
        <AuthStatus />
        <LoginModal isOpen={true} onClose={onClose} onSwitchToRegister={() => {}} />
      </AuthProvider>
    );

    // Fill credentials
    fireEvent.change(screen.getByPlaceholderText(/EMAIL@ARENAPULSE.COM/i), {
      target: { value: 'admin@arenapulse.com' }
    });
    fireEvent.change(screen.getByPlaceholderText(/••••••••/i), {
      target: { value: 'Admin123!' }
    });

    // Submit
    fireEvent.click(screen.getByRole('button', { name: /Initiate Session/i }));

    // Wait for mock delay and check result
    await waitFor(() => {
      expect(screen.getByTestId('user-status')).toHaveTextContent('In: ADMIN');
    }, { timeout: 3000 });
    
    expect(onClose).toHaveBeenCalled();
    expect(localStorage.getItem('arenapulse_session')).toContain('ADMIN');
  });

  it('clears session on logout', async () => {
    // Manually set session
    localStorage.setItem('arenapulse_session', JSON.stringify({
      id: 'u1', email: 'test@test.com', name: 'Test', role: 'USER', token: 'mock-token'
    }));

    render(
      <AuthProvider>
        <AuthStatus />
      </AuthProvider>
    );

    expect(screen.getByTestId('user-status')).toHaveTextContent('In: USER');

    fireEvent.click(screen.getByTestId('logout-btn'));
    
    // AuthContext sets user to null and clears storage
    // Note: logout redirects to / in real code, but here we check state
    expect(localStorage.getItem('arenapulse_session')).toBeNull();
  });
});
