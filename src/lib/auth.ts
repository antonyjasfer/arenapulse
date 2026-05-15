export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  token?: string;
}

export const getSession = (): AuthUser | null => {
  const session = localStorage.getItem('arenapulse_session');
  if (!session) return null;
  try {
    return JSON.parse(session);
  } catch (e) {
    return null;
  }
};

export const setSession = (user: AuthUser) => {
  localStorage.setItem('arenapulse_session', JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem('arenapulse_session');
};
