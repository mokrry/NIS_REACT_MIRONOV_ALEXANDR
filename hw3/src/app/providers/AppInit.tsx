import type { PropsWithChildren } from 'react';
import { useEffect, useMemo } from 'react';
import i18n from 'i18next';

import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks/redux';
import { selectSettings } from '@/features/settings/model/selectors';
import { selectToken } from '@/features/auth/model/selectors';
import { authActions } from '@/features/auth/model/authSlice';
import { useGetMeQuery } from '@/features/auth/api/authApi';
import { Spinner } from '@/shared/ui/Spinner/Spinner';

export function AppInit({ children }: PropsWithChildren) {
    const dispatch = useAppDispatch();
    const token = useAppSelector(selectToken);
    const settings = useAppSelector(selectSettings);

    // если токена нет — запрос /auth/me не нужен
    const meQuery = useGetMeQuery(undefined, { skip: !token });

    // 1) применяем тему мгновенно
    useEffect(() => {
        document.documentElement.dataset.theme = settings.theme;
    }, [settings.theme]);

    // 2) применяем язык мгновенно
    useEffect(() => {
        void i18n.changeLanguage(settings.language);
    }, [settings.language]);

    // 3) если /auth/me успешно — сохраняем user
    useEffect(() => {
        if (meQuery.data) {
            dispatch(authActions.setUser(meQuery.data));
        }
    }, [dispatch, meQuery.data]);

    // 4) если токен битый/протух — чистим сессию
    useEffect(() => {
        if (meQuery.isError) {
            dispatch(authActions.clearSession());
        }
    }, [dispatch, meQuery.isError]);

    const shouldBlockUi = useMemo(() => Boolean(token) && meQuery.isFetching, [token, meQuery.isFetching]);

    if (shouldBlockUi) {
        return (
            <div className="container">
                <div className="card" style={{ padding: 24 }}>
                    <Spinner />
                </div>
            </div>
        );
    }

    return children;
}