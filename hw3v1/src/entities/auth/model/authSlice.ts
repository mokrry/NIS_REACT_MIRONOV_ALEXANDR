import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from './types';
import { loadAuthToken } from '@/shared/lib/storage/storage';

const initialState: AuthState = {
    token: loadAuthToken(),
    user: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(state, action: PayloadAction<{ token: string; user: User }>) {
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        setUser(state, action: PayloadAction<User | null>) {
            state.user = action.payload;
        },
        logout(state) {
            state.token = null;
            state.user = null;
        },
    },
});

export const { actions: authActions, reducer: authReducer } = authSlice;