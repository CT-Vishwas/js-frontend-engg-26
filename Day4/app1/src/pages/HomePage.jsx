import { Container, Row, Col } from "react-bootstrap";
import EventCard from "../components/EventCard";
import { Link } from "react-router";
import { useEvents } from "../context/Eventscontext";


function HomePage() {
    const { events, loading, error } = useEvents();
  
    return (
    // <div className="d-flex flex-column flex-md-row gap-2">
    //   {events.map(event => <EventCard event={event}/>)}
    // </div>

    <Container className="my-4">
      <div className="d-flex justify-content-between align-items-center p-4">
      <h2>Events</h2>
      <Link to={"/events/register"} className="btn btn-primary ">Add Event</Link>
      </div>
      {loading ? (
        <p>Loading Events</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : events.length !== 0 ? (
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