/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createEvent, getEvents } from "../services/eventService";

const EventsContext = createContext(null);

export function EventsProvider({children}) {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function loadEvents() {
            try {
                const data = await getEvents();
                if (isMounted) {
                    setEvents(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadEvents();

        return () => {
            isMounted = false;
        };
    }, []);

    const addEvent = useCallback(async (eventData) => {
        const createdEvent = await createEvent(eventData);
        setEvents((currentEvents) => [...currentEvents, createdEvent]);
        setError(null);
        return createdEvent;
    }, []);

    const value = useMemo(
        () => ({ events, loading, error, addEvent }),
        [events, loading, error, addEvent]
    );

    return (
        <EventsContext.Provider value={value}>
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventsContext);

    if (!context) {
        throw new Error("useEvents must be used within an EventsProvider");
    }

    return context;
}