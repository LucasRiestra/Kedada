import { useAllEvents } from './hooks/useEvents';
import { EventCard } from './components/events/EventCard';

function App() {
  const { data: eventsData, isLoading, error } = useAllEvents();

  const sortedEvents = eventsData?.data ?
    [...eventsData.data].sort((a, b) => {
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

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="py-12 text-center">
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

        {eventsData?.success && sortedEvents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedEvents.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        )}

        {eventsData?.success && eventsData.data?.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No hay eventos disponibles</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
