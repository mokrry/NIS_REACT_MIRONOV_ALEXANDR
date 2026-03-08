import { useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { Alert } from '@/shared/ui/Alert';
import { useLoginMutation, useMeQuery } from '@/entities/auth/api/authApi';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { authActions } from '@/entities/auth/model/authSlice';
import { getApiErrorMessage } from '@/shared/lib/api/getApiErrorMessage';
import { selectToken } from '@/entities/auth/model/selectors';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';

type LocationState = { from?: { pathname?: string } };

export function LoginForm() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const [username, setUsername] = useState('emilys');
    const [password, setPassword] = useState('emilyspass');
    const [localError, setLocalError] = useState<string | null>(null);

    const [login, { isLoading }] = useLoginMutation();
    const token = useAppSelector(selectToken);
    const meQuery = useMeQuery(undefined, { skip: !token });

    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as LocationState | null)?.from?.pathname ?? '/';

    const canSubmit = useMemo(
        () => username.trim().length >= 2 && password.trim().length >= 4,
        [username, password],
    );

    const onSubmit = async (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setLocalError(null);

        if (!canSubmit) {
            setLocalError(t('errors.required'));
            return;
        }

        try {
            const res = await login({
                username: username.trim(),
                password: password.trim(),
                expiresInMins: 60,
            }).unwrap();

            dispatch(
                authActions.setCredentials({
                    token: res.accessToken,
                    user: {
                        id: res.id,
                        username: res.username,
                        email: res.email,
                        firstName: res.firstName,
                        lastName: res.lastName,
                        image: res.image,
                    },
                }),
            );

            if (meQuery.data) dispatch(authActions.setUser(meQuery.data));
            navigate(from, { replace: true });
        } catch (err) {
            const { status } = getApiErrorMessage(err);
            if (status === 400 || status === 401) setLocalError(t('errors.unauthorized'));
            else setLocalError(t('errors.unknown'));
        }
    };

    return (
        <form onSubmit={onSubmit} className="grid" style={{ gap: 12 }}>
            {localError ? <Alert>{localError}</Alert> : null}

            <label className="grid" style={{ gap: 6 }}>
                <div className="small">{t('login.username')}</div>
                <Input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
            </label>

            <label className="grid" style={{ gap: 6 }}>
                <div className="small">{t('login.password')}</div>
                <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    autoComplete="current-password"
                />
            </label>

            <Button type="submit" disabled={!canSubmit || isLoading}>
                {t('login.submit')}
            </Button>

            <div className="small">{t('login.hint')}</div>
        </form>
    );
}