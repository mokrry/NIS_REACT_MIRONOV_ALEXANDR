import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/Card';
import { Button } from '@/shared/ui/Button';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectUser } from '@/entities/auth/model/selectors';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { authActions } from '@/entities/auth/model/authSlice';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '@/shared/lib/router/paths';

export default function ProfilePage() {
    const { t } = useTranslation();
    const user = useAppSelector(selectUser);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    return (
        <div className="container">
            <h2 style={{ marginTop: 0 }}>{t('profile.title')}</h2>

            <Card>
                <div className="grid" style={{ gap: 10 }}>
                    <div>
                        <div className="small">{t('profile.name')}</div>
                        <div style={{ fontWeight: 800 }}>
                            {user ? `${user.firstName} ${user.lastName}` : '-'}
                        </div>
                    </div>

                    <div>
                        <div className="small">{t('profile.email')}</div>
                        <div style={{ fontWeight: 800 }}>{user?.email ?? '-'}</div>
                    </div>

                    <div style={{ marginTop: 6 }}>
                        <Button
                            variant="ghost"
                            onClick={() => {
                                dispatch(authActions.logout());
                                navigate(PATHS.login, { replace: true });
                            }}
                        >
                            {t('profile.logout')}
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
}