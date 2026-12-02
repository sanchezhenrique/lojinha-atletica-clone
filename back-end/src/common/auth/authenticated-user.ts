export interface AuthenticatedUser {
  id: string;
  role: 'USER' | 'ADMIN';
}
