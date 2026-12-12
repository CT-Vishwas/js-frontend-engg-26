// import React, { useState } from 'react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { getEventById } from '../services/eventService';
import christmasParty from '../assets/christmasParty.png';

function EventDetails() {
    const { eventId } = useParams();
    const navigate = useNavigate();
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

                const event = await getEventById(eventId, {signal: controller.signal});
                setEvent(event);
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

    const eventImage = event.image || event.imageUrl || christmasParty;

    return (
        <Container className="my-4">
            <Button
                variant="outline-secondary"
                className="mb-4"
                onClick={() => navigate(-1)}
            >
                Back
            </Button>

            <Row className="align-items-start g-4">
                <Col lg={7}>
                    <h1>{event.title || 'Event Details'}</h1>
                    {event.description && <p>{event.description}</p>}
                    {event.date && <p><strong>Date:</strong> {event.date}</p>}
                    {event.location && <p><strong>Location:</strong> {event.location}</p>}
                    <p className="text-secondary">Event ID: {eventId}</p>
                </Col>
                <Col lg={5}>
                    <img
                        src={eventImage}
                        alt={event.title || 'Event'}
                        className="img-fluid rounded shadow-sm w-100"
                    />
                </Col>
            </Row>
        </Container>
     );
}

export default EventDetails;