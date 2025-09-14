import { useQuery } from '@tanstack/react-query';
import { eventsService } from '../services/events.service';
import type { EventType } from '../schemas/event.schema';

export const useAllEvents = () => {
  return useQuery({
    queryKey: ['events', 'all'],
    queryFn: eventsService.getAllEvents,
  });
};

export const useFiestas = () => {
  return useQuery({
    queryKey: ['events', 'fiestas'],
    queryFn: eventsService.getFiestas,
  });
};

export const useFestivales = () => {
  return useQuery({
    queryKey: ['events', 'festivales'],
    queryFn: eventsService.getFestivales,
  });
};

export const useEventsByType = (type: EventType) => {
  return useQuery({
    queryKey: ['events', type],
    queryFn: () => eventsService.getEventsByType(type),
    enabled: !!type,
  });
};