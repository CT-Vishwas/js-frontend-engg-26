// import React, { useState } from 'react';
import { useParams } from 'react-router';

function EventDetails() {
    const { eventId } = useParams();
    // const [event, setEvent] = useState(null);

    return ( 
        <>
        <h1>Event Details</h1>
        <p>Event ID: {eventId}</p>
        </>

     );
}

export default EventDetails;