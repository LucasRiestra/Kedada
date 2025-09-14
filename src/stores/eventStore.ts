import { create } from 'zustand';
import type { EventType } from '../schemas/event.schema';

interface EventStore {
  selectedEventType: EventType | 'all';
  setSelectedEventType: (type: EventType | 'all') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const useEventStore = create<EventStore>((set) => ({
  selectedEventType: 'all',
  setSelectedEventType: (type) => set({ selectedEventType: type }),
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
}));