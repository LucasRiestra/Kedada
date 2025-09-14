import axios from 'axios';
import { ApiResponseSchema } from '../schemas/event.schema';
import type { EventType } from '../schemas/event.schema';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://kedadabackend.onrender.com/api';

export const eventsService = {
  async getAllEvents() {
    const response = await axios.get(`${API_BASE_URL}/events/all`);
    return ApiResponseSchema.parse(response.data);
  },

  async getFiestas() {
    const response = await axios.get(`${API_BASE_URL}/events/fiestas`);
    return ApiResponseSchema.parse(response.data);
  },

  async getFestivales() {
    const response = await axios.get(`${API_BASE_URL}/events/festivales`);
    return ApiResponseSchema.parse(response.data);
  },

  async getEventsByType(type: EventType) {
    const response = await axios.get(`${API_BASE_URL}/events/${type}`);
    return ApiResponseSchema.parse(response.data);
  },
};