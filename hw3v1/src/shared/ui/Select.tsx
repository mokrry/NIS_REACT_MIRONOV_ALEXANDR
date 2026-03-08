type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
    value: T;
    onChange: (value: T) => void;
    options: Array<Option<T>>;
};

export function Select<T extends string>({ value, onChange, options }: Props<T>) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value as T)}
            style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text)',
                outline: 'none',
            }}
        >
            {options.map((o) => (
                <option key={o.value} value={o.value}>
                    {o.label}
                </option>
            ))}
        </select>
    );
}