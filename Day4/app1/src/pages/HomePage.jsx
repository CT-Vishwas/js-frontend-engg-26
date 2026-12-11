import { Container, Row, Col } from "react-bootstrap";
import EventCard from "../components/EventCard";
import { useEffect, useState } from "react";
import { getEvents } from "../services/eventService";


function HomePage() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
      let isMounted = true;

      getEvents().then((eventList) => {
        if (isMounted) {
          setEvents(eventList);
        }
      });

      return () => {
        isMounted = false;
      };
    }, []);
  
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