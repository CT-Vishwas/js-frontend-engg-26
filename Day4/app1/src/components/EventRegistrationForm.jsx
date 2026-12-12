import { useState } from 'react'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import { useEvents } from '../context/Eventscontext'

function EventRegistrationForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const { addEvent } = useEvents()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError(null)
      await addEvent({ title, description })
      setTitle('')
      setDescription('')
      navigate('/')
    } catch (err) {
      setError(err.message || 'Failed to register event')
    } finally {
      setSubmitting(false)
    }
  }

  function handleChange(event) {
    const value = event.target.value

    if (!/^\d/.test(value)) {
      setTitle(value)
    }
  }

  return (
    <Container className="my-4">
      <h2>Register Event</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            disabled={submitting}
          />
        </Form.Group>

        <div className="d-flex gap-2">
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Registering...' : 'Register Event'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate('/')}
            disabled={submitting}
          >
            Cancel
          </Button>
        </div>
      </Form>
    </Container>
  )
}

export default EventRegistrationForm
