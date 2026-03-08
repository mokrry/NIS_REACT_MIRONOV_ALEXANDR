import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
    const { t } = useTranslation();

    return (
        <div className="container" style={{ paddingTop: 40 }}>
            <h2 style={{ marginTop: 0 }}>{t('notFound.title')}</h2>
            <Link className="small" to="/">
                {t('notFound.goHome')}
            </Link>
        </div>
    );
}