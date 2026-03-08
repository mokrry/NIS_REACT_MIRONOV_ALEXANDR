export function EmptyState({ title, description }: { title: string; description?: string }) {
    return (
        <div style={{ padding: 14, border: '1px dashed var(--border)', borderRadius: 14 }}>
            <div style={{ fontWeight: 700 }}>{title}</div>
            {description ? <div className="small">{description}</div> : null}
        </div>
    );
}