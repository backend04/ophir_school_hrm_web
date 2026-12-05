import { api, TOKEN_KEY } from '../api';
import errorHandler from '../../utils/error-handler';
import { mockLoginRequest, mockLogoutRequest } from '../../data/Auth/authMock';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

const USER_KEY = 'USER_KEY';
const USE_MOCK = true;

export function getStoredToken() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token || token === 'undefined' || token === 'null') {
    return null;
  }
  return token;
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function loginApi(payload: LoginPayload) {
  try {
    if (USE_MOCK) {
      const { user, token } = await mockLoginRequest(payload);
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return user;
    }
    const res = await api.post('/api/auth/login', payload);
    const data = res.data;

    if (data?.status !== 200) {
      throw new Error(data?.message || 'Login failed.');
    }

    const user: AuthUser = {
      id: String(data.user?.id ?? ''),
      name: String(data.user?.name ?? ''),
      email: String(data.user?.email ?? payload.email),
      role: String(data.user?.role ?? ''),
    };

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    return user;
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}

export async function logoutApi() {
  try {
    if (USE_MOCK) {
      await mockLogoutRequest();
      return;
    }
    await api.post('/api/auth/logout');
  } catch {
  } finally {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}