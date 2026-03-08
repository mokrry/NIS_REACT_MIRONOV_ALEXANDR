import type { RootState } from '@/app/store/store';

export const selectTheme = (s: RootState) => s.settings.theme;
export const selectLanguage = (s: RootState) => s.settings.language;
export const selectPageSize = (s: RootState) => s.settings.pageSize;