import { Container, Row, Col } from "react-bootstrap";
import EventCard from "../components/EventCard";
import { useEffect, useState } from "react";
import { getEvents } from "../services/eventService";
import { Link } from "react-router";


function HomePage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const controller = new AbortController();

      async function loadHomePageEvents(){
        try {
          setLoading(true);
          setError(null);
          setEvents([]);

          const eventList = await getEvents({signal: controller.signal});
          setEvents(eventList);
        } catch (err) {
          if (err.name !== 'AbortError') {
            setError(err.message || 'Something went wrong');
            setEvents([]);
          }
        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      }

      loadHomePageEvents();

      return () => controller.abort();
    }, []);
  
    return (
    // <div className="d-flex flex-column flex-md-row gap-2">
    //   {events.map(event => <EventCard event={event}/>)}
    // </div>

    <Container className="my-4">
      <h2>Events</h2>
      <Link to={"/events/register"} className="btn btn-primary">Register</Link>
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