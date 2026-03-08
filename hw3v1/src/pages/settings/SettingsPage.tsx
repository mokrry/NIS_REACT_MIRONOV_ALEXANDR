import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/Card';
import { Select } from '@/shared/ui/Select';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectLanguage, selectPageSize, selectTheme } from '@/entities/settings/model/selectors';
import { settingsActions } from '@/entities/settings/model/settingsSlice';
import type { Language, Theme } from '@/entities/settings/model/types';

export default function SettingsPage() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const theme = useAppSelector(selectTheme);
    const language = useAppSelector(selectLanguage);
    const pageSize = useAppSelector(selectPageSize);

    return (
        <div className="container">
            <h2 style={{ marginTop: 0 }}>{t('settings.title')}</h2>

            <Card>
                <div className="grid" style={{ gap: 14 }}>
                    <div className="grid" style={{ gap: 6 }}>
                        <div className="small">{t('settings.language')}</div>
                        <Select<Language>
                            value={language}
                            onChange={(v) => dispatch(settingsActions.setLanguage(v))}
                            options={[
                                { value: 'ru', label: 'Русский' },
                                { value: 'en', label: 'English' }
                            ]}
                        />
                    </div>

                    <div className="grid" style={{ gap: 6 }}>
                        <div className="small">{t('settings.theme')}</div>
                        <Select<Theme>
                            value={theme}
                            onChange={(v) => dispatch(settingsActions.setTheme(v))}
                            options={[
                                { value: 'light', label: t('settings.themes.light') },
                                { value: 'dark', label: t('settings.themes.dark') }
                            ]}
                        />
                    </div>

                    <div className="grid" style={{ gap: 6 }}>
                        <div className="small">{t('settings.pageSize')}</div>
                        <Select<'10' | '20' | '30'>
                            value={String(pageSize) as '10' | '20' | '30'}
                            onChange={(v) => dispatch(settingsActions.setPageSize(Number(v) as 10 | 20 | 30))}
                            options={[
                                { value: '10', label: '10' },
                                { value: '20', label: '20' },
                                { value: '30', label: '30' }
                            ]}
                        />
                    </div>
                </div>
            </Card>
        </div>
    );
}