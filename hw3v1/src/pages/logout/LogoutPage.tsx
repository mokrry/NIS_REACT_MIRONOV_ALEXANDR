import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { authActions } from '@/entities/auth/model/authSlice';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '@/shared/lib/router/paths';

export default function LogoutPage() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(authActions.logout());
        navigate(PATHS.login, { replace: true });
    }, [dispatch, navigate]);

    return (
        <div className="container">
            <h2 style={{ marginTop: 0 }}>{t('logout.title')}</h2>
            <div className="small">{t('logout.done')}</div>
        </div>
    );
}