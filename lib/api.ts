import { API_CONFIG, SESSION_KEYS } from './config';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(SESSION_KEYS.authToken);
}

export function setAuthToken(token: string) {
  localStorage.setItem(SESSION_KEYS.authToken, token);
}

export function clearAuthToken() {
  localStorage.removeItem(SESSION_KEYS.authToken);
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getAuthToken();
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      typeof data.message === 'string'
        ? data.message
        : Array.isArray(data.message)
          ? data.message.join(', ')
          : 'Възникна грешка';
    throw new ApiError(message, response.status);
  }

  return data as T;
}
