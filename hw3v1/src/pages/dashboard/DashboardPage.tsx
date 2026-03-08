import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { useMeQuery } from '@/entities/auth/api/authApi';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { authActions } from '@/entities/auth/model/authSlice';
import { selectToken } from '@/entities/auth/model/selectors';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';

export default function DashboardPage() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const token = useAppSelector(selectToken);

    // Авто-инициализация user после перезагрузки (если токен есть)
    const { data, error } = useMeQuery(undefined, { skip: !token });

    useEffect(() => {
        if (data) dispatch(authActions.setUser(data));
    }, [data, dispatch]);

    useEffect(() => {
        // если токен протух — чистим
        const e = error as { status?: number } | undefined;
        if (e?.status === 401) dispatch(authActions.logout());
    }, [error, dispatch]);

    return (
        <div className="container">
            <h2 style={{ marginTop: 0 }}>{t('dashboard.title')}</h2>
            <div className="small">{t('dashboard.text')}</div>
        </div>
    );
}