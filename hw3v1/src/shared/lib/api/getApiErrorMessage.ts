import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type ErrorWithMessage = { message?: string };

export function getApiErrorMessage(error: unknown): { status?: number; message: string } {
    if (!error) return { message: 'Unknown error' };

    const fbq = error as FetchBaseQueryError;

    if (typeof fbq === 'object' && fbq && 'status' in fbq) {
        const status = typeof fbq.status === 'number' ? fbq.status : undefined;
        const data = (fbq as { data?: unknown }).data as ErrorWithMessage | undefined;

        if (data?.message) return { status, message: data.message };
        if (typeof fbq.status === 'string') return { status: undefined, message: fbq.status };
        return { status, message: 'Request failed' };
    }

    const anyErr = error as { message?: string };
    return { message: anyErr.message ?? 'Unknown error' };
}