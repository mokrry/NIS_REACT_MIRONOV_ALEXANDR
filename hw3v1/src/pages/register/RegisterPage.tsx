import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/Card';

export default function RegisterPage() {
    const { t } = useTranslation();

    return (
        <div className="container" style={{ maxWidth: 520, paddingTop: 40 }}>
            <Card>
                <div style={{ fontSize: 22, fontWeight: 900, marginBottom: 12 }}>{t('register.title')}</div>
                <div className="small">{t('register.stub')}</div>
            </Card>
        </div>
    );
}