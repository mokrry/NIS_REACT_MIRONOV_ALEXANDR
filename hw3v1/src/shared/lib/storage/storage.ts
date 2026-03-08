import type { SettingsState } from '@/entities/settings/model/types';

const AUTH_TOKEN_KEY = 'ea_auth_token';
const SETTINGS_KEY = 'ea_settings';

export function loadAuthToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function saveAuthToken(token: string | null) {
    if (!token) localStorage.removeItem(AUTH_TOKEN_KEY);
    else localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function loadSettings(): SettingsState | null {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    try {
        return JSON.parse(raw) as SettingsState;
    } catch {
        return null;
    }
}

export function saveSettings(settings: SettingsState) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}