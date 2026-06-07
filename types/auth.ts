export type User = {
  id: string;
  email: string;
  name: string | null;
  role: 'USER' | 'ADMIN';
  authProvider: string;
  createdAt: string;
};

export type AuthResponse = {
  accessToken: string;
  user: User;
};
