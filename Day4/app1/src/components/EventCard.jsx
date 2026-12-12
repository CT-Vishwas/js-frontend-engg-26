import { Link } from 'react-router';
import Card from 'react-bootstrap/Card';
import christmasParty from '../assets/christmasParty.png'
import { useState } from 'react';
import EventModal from "../components/EventModal";

function EventCard({event}) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return ( 
        <>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={christmasParty} onClick={handleShow}/>
      <Card.Body>
        <Card.Title>{event.title}</Card.Title>
        <Card.Text>
         {event.description}
        </Card.Text>
        <Link to={`/events/${event.id}`} className='btn btn-success'>Details</Link>
      </Card.Body>
    </Card>
    <EventModal showModal={show} event={event} handleClose={handleClose}/>
    </>
     );
}

export default EventCard;