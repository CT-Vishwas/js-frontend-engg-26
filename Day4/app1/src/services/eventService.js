// const events = 
// export const getEvents = async () => events;
const BASE_URL = 'http://localhost:5000/events';

export async function getEvents() {

  try {
    const res = await fetch(BASE_URL);
    const data = await res.json();

    return data;
  } catch (error) {
    console.log(error.message);

  }
}
