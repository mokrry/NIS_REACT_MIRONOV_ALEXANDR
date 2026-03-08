import { Spinner } from './Spinner';

export function PageLoader() {
    return (
        <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
            <Spinner />
        </div>
    );
}