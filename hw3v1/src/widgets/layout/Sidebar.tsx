import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PATHS } from '@/shared/lib/router/paths';

export function Sidebar() {
    const { t } = useTranslation();

    return (
        <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>{t('appName')}</div>

            <nav className="nav">
                <NavLink to="/">{t('nav.dashboard')}</NavLink>
                <NavLink to={PATHS.products}>{t('nav.products')}</NavLink>
                <NavLink to={PATHS.profile}>{t('nav.profile')}</NavLink>
                <NavLink to={PATHS.settings}>{t('nav.settings')}</NavLink>
                <NavLink to={PATHS.logout}>{t('nav.logout')}</NavLink>
            </nav>
        </div>
    );
}