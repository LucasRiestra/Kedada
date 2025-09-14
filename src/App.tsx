import { useAllEvents } from './hooks/useEvents';
import { EventCard } from './components/events/EventCard';
import { useState, useEffect } from 'react';
import { ImageModal } from './components/common/ImageModal';

function App() {
  const { data: eventsData, isLoading, error } = useAllEvents();
  const [sharedEventModal, setSharedEventModal] = useState<{
    event: any;
    isOpen: boolean;
  } | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('Todos');

  const createEventSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 50);
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const eventSlug = urlParams.get('evento');

    if (eventSlug && eventsData?.data) {
      const event = eventsData.data.find(event => {
        if (!event.title) return false;
        return createEventSlug(event.title) === eventSlug;
      });

      if (event && event.imageUrl &&
          !event.imageUrl.toLowerCase().endsWith('.png') &&
          !event.imageUrl.includes('blank.png')) {
        setSharedEventModal({ event, isOpen: true });
      }
    }
  }, [eventsData]);

  const filteredAndSortedEvents = eventsData?.data ?
    [...eventsData.data]
      .filter(event => {
        if (selectedFilter === 'Todos') return true;
        return event.type === selectedFilter;
      })
      .sort((a, b) => {
        const hasValidImageA = a.imageUrl &&
          !a.imageUrl.toLowerCase().endsWith('.png') &&
          !a.imageUrl.includes('blank.png');
        const hasValidImageB = b.imageUrl &&
          !b.imageUrl.toLowerCase().endsWith('.png') &&
          !b.imageUrl.includes('blank.png');

        if (hasValidImageA && !hasValidImageB) return -1;
        if (!hasValidImageA && hasValidImageB) return 1;
        return 0;
      }) : [];

  const filterOptions = ['Todos', 'Fiestas', 'Festivales', 'Espectáculos', 'Exposiciones'];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="py-2 text-center">
        <img
          src="/Logokedada.png"
          alt="Kedada Logo"
          className="mx-auto mb-6 w-48 h-48 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
        />
        <h1 className="text-6xl font-bold text-white mb-4"
            style={{
              textShadow: '0 0 20px #8b5cf6, 0 0 40px #8b5cf6, 0 0 60px #8b5cf6'
            }}>
          Kedada
        </h1>
        <p className="text-gray-300 text-lg">
          Recopilamos info de eventos en Almería
        </p>
      </header>

      {/* Filter Buttons */}
      <div className="container mx-auto px-4 pb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedFilter === filter
                  ? 'bg-purple-600 text-white border-2 border-purple-400'
                  : 'bg-transparent text-gray-300 border-2 border-purple-600 hover:border-purple-400 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Events Section */}
      <main className="container mx-auto px-4 pb-12">
        {isLoading && (
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p>Cargando eventos...</p>
          </div>
        )}

        {error && (
          <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg max-w-md mx-auto">
            <p>Error al cargar los eventos</p>
            <p className="text-sm mt-2">Asegúrate de que el backend esté ejecutándose</p>
          </div>
        )}

        {eventsData?.success && filteredAndSortedEvents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedEvents.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        )}

        {eventsData?.success && filteredAndSortedEvents.length === 0 && eventsData.data && eventsData.data.length > 0 && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No hay eventos de tipo "{selectedFilter}"</p>
          </div>
        )}

        {eventsData?.success && eventsData.data?.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No hay eventos disponibles</p>
          </div>
        )}
      </main>

      {/* Shared Event Modal */}
      {sharedEventModal && (
        <ImageModal
          isOpen={sharedEventModal.isOpen}
          onClose={() => {
            setSharedEventModal(null);
            // Limpiar URL sin recargar la página
            window.history.replaceState({}, '', window.location.pathname);
          }}
          imageUrl={sharedEventModal.event.imageUrl!}
          imageAlt={sharedEventModal.event.imageAlt || sharedEventModal.event.title || 'Evento'}
          title={sharedEventModal.event.title || 'Evento'}
          eventData={{
            startDate: sharedEventModal.event.startDate || undefined,
            location: sharedEventModal.event.location || undefined
          }}
        />
      )}
    </div>
  )
}

export default App
