import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/shared/api/baseApi';
import { authReducer } from '@/entities/auth/model/authSlice';
import { settingsReducer } from '@/entities/settings/model/settingsSlice';
import { saveAuthToken, saveSettings } from '@/shared/lib/storage/storage';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        settings: settingsReducer,
        [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});

store.subscribe(() => {
    const state = store.getState();
    saveAuthToken(state.auth.token);
    saveSettings(state.settings);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;