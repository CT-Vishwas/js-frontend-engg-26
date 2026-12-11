import { Container, Row, Col } from "react-bootstrap";
import EventCard from "../components/EventCard";



const events = [
  {
    id: 1,
    title: "Christmas Party 1",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 2,
    title: "Christmas Party 2",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 3,
    title: "Christmas Party 3",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 4,
    title: "Christmas Party 2",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 5,
    title: "Christmas Party 2",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 6,
    title: "Christmas Party 2",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },

]


function HomePage() {
    // const handleShow = () => setShow(true);
  
    return (
    // <div className="d-flex flex-column flex-md-row gap-2">
    //   {events.map(event => <EventCard event={event}/>)}
    // </div>

    <Container className="my-4">
      <h2>Events</h2>
      {events && events.length != 0 ? (
        <Row xs={1} sm={2} md={3} lg={3} className="g-4 g-lg-3">
          {events.map(e => (
            <Col key={e.id}>
              <EventCard event={e} />
            </Col>
          ))}
        </Row>
      ) : (
        <p>No Data Available</p>
      )
      }
      
    </Container>

  );
}

export default HomePage;