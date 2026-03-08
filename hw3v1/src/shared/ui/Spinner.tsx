export function Spinner() {
    return (
        <div
            style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                border: '3px solid var(--border)',
                borderTopColor: 'var(--primary)',
                animation: 'spin 1s linear infinite',
            }}
        />
    );
}