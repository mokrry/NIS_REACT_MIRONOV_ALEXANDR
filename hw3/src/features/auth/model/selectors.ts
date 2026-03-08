import type { RootState } from '@/app/store/store';

export const selectToken = (s: RootState) => s.auth.token;
export const selectIsAuthenticated = (s: RootState) => Boolean(s.auth.token);