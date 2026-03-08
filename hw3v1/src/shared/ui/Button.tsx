import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'ghost';
};

export function Button({ variant = 'primary', style, ...props }: Props) {
    const base: React.CSSProperties = {
        padding: '10px 12px',
        borderRadius: 12,
        border: '1px solid var(--border)',
        cursor: 'pointer',
        fontWeight: 600,
    };

    const variants: Record<'primary' | 'ghost', React.CSSProperties> = {
        primary: { background: 'var(--primary)', color: 'white', borderColor: 'transparent' },
        ghost: { background: 'transparent', color: 'var(--text)' },
    };

    return <button {...props} style={{ ...base, ...variants[variant], ...style }} />;
}