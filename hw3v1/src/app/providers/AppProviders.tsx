import React from 'react';
import { StoreProvider } from './StoreProvider';
import { ErrorBoundary } from '@/shared/ui/ErrorBoundary';
import { SettingsApplier } from './SettingsApplier';

type Props = {
    children: React.ReactNode;
};

export function AppProviders({ children }: Props) {
    return (
        <ErrorBoundary>
            <StoreProvider>
                <SettingsApplier />
                {children}
            </StoreProvider>
        </ErrorBoundary>
    );
}