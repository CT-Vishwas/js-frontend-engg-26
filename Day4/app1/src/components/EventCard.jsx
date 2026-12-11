import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import christmasParty from '../assets/christmasParty.png'

const event = {
    title: "Christmas Party",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
}

function EventCard() {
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