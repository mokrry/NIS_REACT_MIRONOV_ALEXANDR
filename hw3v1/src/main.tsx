import React from 'react';
import ReactDOM from 'react-dom/client';

import '@/shared/lib/i18n/i18n';
import '@/app/styles/index.css';

import { AppProviders } from '@/app/providers/AppProviders';
import { AppRouter } from '@/app/router/AppRouter';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AppProviders>
            <AppRouter />
        </AppProviders>
    </React.StrictMode>,
);