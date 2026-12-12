import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router'

function AboutPage() {
  return (
    <main>
      <section className="text-center py-5">
        <h1 className="mb-3">About Events App</h1>
        <p className="lead mx-auto" style={{ maxWidth: '700px' }}>
          Events App makes it easy to discover, register, and manage community
          events from one simple place.
        </p>
        <Link to="/" className="btn btn-primary mt-2">
          Browse Events
        </Link>
      </section>

      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Discover Events</Card.Title>
              <Card.Text>
                Browse upcoming events and find the details that matter before
                deciding to attend.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Create and Share</Card.Title>
              <Card.Text>
                Organizers can register new events with a title and description,
                making participation opportunities easy to find.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Stay Connected</Card.Title>
              <Card.Text>
                View event information quickly and keep the community informed
                with clear, accessible listings.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <section className="py-5 text-center">
        <h2 className="mb-3">Bring People Together</h2>
        <p className="mx-auto" style={{ maxWidth: '650px' }}>
          Our goal is to help people spend less time searching and more time
          enjoying memorable experiences. Create an event today and help your
          community come together.
        </p>
        <Link to="/events/register" className="btn btn-outline-primary">
          Register an Event
        </Link>
      </section>
    </main>
  )
}

export default AboutPage