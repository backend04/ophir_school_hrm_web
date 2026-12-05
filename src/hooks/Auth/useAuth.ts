import { useState, useCallback } from 'react';
import type { AuthUser, LoginPayload } from '../../services/Auth/authService';
import {getStoredToken, getStoredUser, loginApi, logoutApi} from '../../services/Auth/authService';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true);
    setError(null);
    try {
      const loggedInUser = await loginApi(payload);
      setUser(loggedInUser);
      setToken(getStoredToken());
      return loggedInUser;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Login Fail!';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await logoutApi();
    } finally {
      setUser(null);
      setToken(null);
      setLoading(false);
    }
  }, []);

  return {
    user,
    isAuthenticated: Boolean(token),
    loading,
    error,
    login,
    logout,
  };
}