import React from 'react';
import { Alert } from './Alert';

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends React.Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    override componentDidCatch(error: unknown) {
        // eslint-disable-next-line no-console
        console.error('ErrorBoundary caught:', error);
    }

    override render() {
        if (this.state.hasError) {
            return (
                <div className="container">
                    <Alert>
                        <div style={{ fontWeight: 700 }}>Something went wrong</div>
                        <div className="small">Reload the page.</div>
                    </Alert>
                </div>
            );
        }
        return this.props.children;
    }
}