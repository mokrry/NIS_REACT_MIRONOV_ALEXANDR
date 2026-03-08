import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectUser } from '@/entities/auth/model/selectors';

export function Header() {
    const { t } = useTranslation();
    const user = useAppSelector(selectUser);

    return (
        <>
            <div style={{ fontWeight: 800 }}>{t('appName')}</div>
            <div className="small">
                {user ? `${user.firstName} ${user.lastName} • ${user.email}` : ''}
            </div>
        </>
    );
}