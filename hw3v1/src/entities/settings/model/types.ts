export type Theme = 'light' | 'dark';
export type Language = 'ru' | 'en';

export type SettingsState = {
    theme: Theme;
    language: Language;
    pageSize: 10 | 20 | 30;
};