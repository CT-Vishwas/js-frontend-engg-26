// import React, { useState } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

function EventDetails() {
    const { eventId } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [event, setEvent] = useState(null);

    // const [event, setEvent] = useState(null);
    useEffect(()=>{
        if(!eventId) return;

        const controller = new AbortController();

        async function fetchEventDetails() {
            try{
                setLoading(true);
                setError(null);
                setEvent(null);

                const res = await fetch('', {signal: controller.signal})

                if(res.status === 404){
                    throw new Error("Event Not Found");
                }

                if(!res.ok){
                    throw new Error('Failed to load event');
                }

                const data = await res.json();
                setEvent(data);
            } catch(err){
                if(err.name !== 'AbortError'){
                    setError(err.message || 'Something went wrong')
                }
            }finally{
                setLoading(false);
            }
        }
        fetchEventDetails();

        return () => controller.abort();

    }, [eventId]);

    if(loading) return <p>Loading Event Details</p>;
    if(error){
        return (
            <div>
                Error: {error}
            </div>
        )
    }

    if(!event) return null;

    return ( 
        <>
        <h1>Event Details</h1>
        <p>Event ID: {eventId}</p>
        </>
     );
}

export default EventDetails;