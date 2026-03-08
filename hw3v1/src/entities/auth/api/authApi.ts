import { baseApi } from '@/shared/api/baseApi';
import type { User } from '@/entities/auth/model/types';

type LoginRequest = {
    username: string;
    password: string;
    expiresInMins?: number;
};

type LoginResponse = User & {
    accessToken: string;
    refreshToken?: string;
};

export const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation<LoginResponse, LoginRequest>({
            query: (body) => ({
                url: '/auth/login',
                method: 'POST',
                body,
                headers: { 'Content-Type': 'application/json' },
            }),
            invalidatesTags: ['Me'],
        }),
        me: build.query<User, void>({
            query: () => ({
                url: '/auth/me',
                method: 'GET'
            }),
            providesTags: ['Me'],
        }),
    }),
});

export const { useLoginMutation, useMeQuery } = authApi;