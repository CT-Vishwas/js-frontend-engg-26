import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import christmasParty from '../assets/christmasParty.png'

function EventCard({event}) {
    return ( 
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={christmasParty}/>
      <Card.Body>
        <Card.Title>{event.title}</Card.Title>
        <Card.Text>
         {event.description}
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
     );
}

export default EventCard;