import { useEffect } from 'react';
import i18n from '@/shared/lib/i18n/i18n';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectLanguage, selectTheme } from '@/entities/settings/model/selectors';

export function SettingsApplier() {
    const theme = useAppSelector(selectTheme);
    const language = useAppSelector(selectLanguage);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    useEffect(() => {
        void i18n.changeLanguage(language);
    }, [language]);

    return null;
}