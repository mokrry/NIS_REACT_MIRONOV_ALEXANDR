import React from 'react';

export function Alert({ children }: { children: React.ReactNode }) {
    return (
        <div
            style={{
                padding: 12,
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'transparent',
            }}
        >
            {children}
        </div>
    );
}