import type { AuthUser, LoginPayload } from '../../services/Auth/authService';

export interface MockAuthAccount extends AuthUser {
  password: string;
  token: string;
}

export const MOCK_USERS: MockAuthAccount[] = [
  {
    id: '1',
    name: 'Hla Hla',
    email: 'hr@company.com',
    password: 'password123',
    role: 'HR Manager',
    token: 'mock-jwt-token-hr-123',
  },
  {
    id: '2',
    name: 'Kyaw Kyaw',
    email: 'admin@company.com',
    password: 'password123',
    role: 'Admin',
    token: 'mock-jwt-token-admin-456',
  },
];

export async function mockLoginRequest(
  payload: LoginPayload
): Promise<{ user: AuthUser; token: string }> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const matched = MOCK_USERS.find(
    (u) =>
      u.email.toLowerCase() === payload.email.trim().toLowerCase() &&
      u.password === payload.password
  );

  if (!matched) {
    throw new Error('Invalid email or password.');
  }

  const user: AuthUser = {
    id: matched.id,
    name: matched.name,
    email: matched.email,
    role: matched.role,
  };

  return {
    user,
    token: matched.token,
  };
}

export async function mockLogoutRequest(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
}