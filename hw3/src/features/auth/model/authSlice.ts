import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
    token: string | null;
};

const initialState: AuthState = {
    token: null,
};

const slice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload;
        },
        clearSession(state) {
            state.token = null;
        },
    },
});

export const authReducer = slice.reducer;
export const authActions = slice.actions;