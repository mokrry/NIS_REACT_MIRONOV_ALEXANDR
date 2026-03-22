// src/context/EventProvider.tsx
import { useState, type ReactNode } from 'react';
import { EventContext, type EventContextValue } from './EventContext';

interface EventProviderProps {
    children: ReactNode;
}

export const EventProvider = ({ children }: EventProviderProps) => {
    const [events, setEvents] = useState<string[]>([]);

    const addEvent = (event: string): void => {
        setEvents(prev => [event, ...prev]);
    };

    const clearEvents = (): void => {
        setEvents([]);
    };

    const value: EventContextValue = { events, addEvent, clearEvents };

    return (
        <EventContext.Provider value={value}>
            {children}
        </EventContext.Provider>
    );
};
