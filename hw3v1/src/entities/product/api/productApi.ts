import { baseApi } from '@/shared/api/baseApi';
import type { Product, ProductsResponse } from '@/entities/product/model/types';

export type GetProductsArgs = {
    q?: string;
    limit: number;
    skip: number;
};

export const productApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query<ProductsResponse, GetProductsArgs>({
            query: ({ q, limit, skip }) => {
                const params = new URLSearchParams();
                params.set('limit', String(limit));
                params.set('skip', String(skip));
                if (q && q.trim().length > 0) params.set('q', q.trim());

                const path = q && q.trim().length > 0 ? '/products/search' : '/products';
                return { url: `${path}?${params.toString()}`, method: 'GET' };
            },
            providesTags: ['Products'],
        }),
        getProductById: build.query<Product, number>({
            query: (id) => ({ url: `/products/${id}`, method: 'GET' }),
        }),
    }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productApi;