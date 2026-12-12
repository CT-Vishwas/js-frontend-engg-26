// const events = 
// export const getEvents = async () => events;
import { request } from './apiClient';

export async function getEvents({signal} = {}) {
  return request('/events', {signal});
}

export async function getEventById(id, {signal} ={}) {
  return request(`/events/${id}`, {signal});
}

export async function createEvent(eventData, {signal} = {}) {
  return request('/events', {
    method: 'POST',
    body: eventData,
    signal,
  });
}

