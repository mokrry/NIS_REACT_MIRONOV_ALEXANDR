import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Card } from '@/shared/ui/Card';
import { LoginForm } from '@/features/authLogin/ui/LoginForm';
import { PATHS } from '@/shared/lib/router/paths';

export default function LoginPage() {
    const { t } = useTranslation();

    return (
        <div className="container" style={{ maxWidth: 520, paddingTop: 40 }}>
            <Card>
                <div style={{ fontSize: 22, fontWeight: 900, marginBottom: 12 }}>{t('login.title')}</div>
                <LoginForm />
                <div style={{ marginTop: 14 }}>
                    <Link className="small" to={PATHS.register}>
                        {t('login.register')}
                    </Link>
                </div>
            </Card>
        </div>
    );
}