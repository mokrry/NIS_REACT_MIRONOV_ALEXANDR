// src/App.tsx
import type { FC } from 'react';
import { EventProvider } from './context/EventProvider'; // или './context/EventContext', если провайдер там
import { Dashboard } from './pages/Dashboard';

export const App: FC = () => {
    return (
        <EventProvider>
            <Dashboard />
        </EventProvider>
    );
};

export default App;
