import type { AuthResponse } from '../types';

export async function login(username: string, password: string): Promise<AuthResponse> {
  const response = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Ошибка авторизации' })) as { message?: string };
    throw new Error(error.message ?? 'Ошибка авторизации');
  }

  return response.json() as Promise<AuthResponse>;
}
