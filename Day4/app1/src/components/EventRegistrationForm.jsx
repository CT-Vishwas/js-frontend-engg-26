import { useState } from 'react'

function EventRegistrationForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    console.log({ title, description })
  }

  function handleChange(event) {
    const value = event.target.value

    if (!/^\d/.test(value)) {
      setTitle(value)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </div>

      <button type="submit">Register Event</button>
    </form>
  )
}

export default EventRegistrationForm
