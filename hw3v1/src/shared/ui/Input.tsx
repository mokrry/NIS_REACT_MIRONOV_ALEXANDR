import React from 'react';

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export function Input(props: Props) {
    return (
        <input
            {...props}
            style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text)',
                outline: 'none',
            }}
        />
    );
}