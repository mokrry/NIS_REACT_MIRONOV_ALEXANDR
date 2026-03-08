import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { loadAuthToken } from '@/shared/lib/storage/storage';

const baseUrl = import.meta.env.VITE_API_BASE ?? 'https://dummyjson.com';

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl,
        prepareHeaders: (headers) => {
            const token = loadAuthToken();
            if (token) headers.set('Authorization', `Bearer ${token}`);
            return headers;
        },
    }),
    tagTypes: ['Products', 'Me'],
    endpoints: () => ({}),
});