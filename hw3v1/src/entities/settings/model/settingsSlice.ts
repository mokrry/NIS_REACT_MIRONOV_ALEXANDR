import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Language, SettingsState, Theme } from './types';
import { loadSettings } from '@/shared/lib/storage/storage';

const fallback: SettingsState = {
    theme: 'light',
    language: 'ru',
    pageSize: 10,
};

const initialState: SettingsState = loadSettings() ?? fallback;

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action: PayloadAction<Theme>) {
            state.theme = action.payload;
        },
        setLanguage(state, action: PayloadAction<Language>) {
            state.language = action.payload;
        },
        setPageSize(state, action: PayloadAction<SettingsState['pageSize']>) {
            state.pageSize = action.payload;
        }
    },
});

export const { actions: settingsActions, reducer: settingsReducer } = settingsSlice;