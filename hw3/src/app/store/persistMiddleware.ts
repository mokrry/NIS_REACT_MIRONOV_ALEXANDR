import type { Middleware } from '@reduxjs/toolkit';

import { authActions } from '@/features/auth/model/authSlice';
import { settingsActions } from '@/features/settings/model/settingsSlice';
import {
    STORAGE_KEYS,
    setJsonToStorage,
    removeFromStorage,
} from '@/shared/lib/storage';
import type { RootState } from '@/app/store/store';

export const persistMiddleware: Middleware<unknown, RootState> =
    (storeApi) => (next) => (action) => {
        const result = next(action);

        if (authActions.setToken.match(action)) {
            setJsonToStorage(STORAGE_KEYS.token, action.payload);
        }

        if (authActions.clearSession.match(action)) {
            removeFromStorage(STORAGE_KEYS.token);
        }

        if (
            settingsActions.setLanguage.match(action) ||
            settingsActions.setTheme.match(action) ||
            settingsActions.setPageSize.match(action)
        ) {
            const state = storeApi.getState();
            setJsonToStorage(STORAGE_KEYS.settings, state.settings);
        }

        return result;
    };