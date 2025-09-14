import { useState } from 'react';
import type { Event } from '../../schemas/event.schema';
import { ImageModal } from '../common/ImageModal';
import { openInGoogleMaps } from '../../utils/maps.utils';

interface EventCardProps {
  event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const shouldShowImage = event.imageUrl &&
    !event.imageUrl.toLowerCase().endsWith('.png') &&
    !event.imageUrl.includes('blank.png');


  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {shouldShowImage && (
        <div
          className="aspect-[3/2] cursor-pointer relative group"
          onClick={() => setIsModalOpen(true)}
        >
          <img
            src={event.imageUrl || ''}
            alt={event.imageAlt || event.title || 'Evento'}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Overlay hint */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
              <div className="text-2xl mb-2">🔍</div>
              <p className="text-sm">Click para ver completo</p>
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
          {event.title}
        </h3>

        <div className="space-y-2 text-gray-300">
          {event.startDate && (
            <div className="flex items-center gap-2">
              <span className="text-purple-400">📅</span>
              <span className="text-sm">
                {event.startDate}
                {event.endDate && event.endDate !== event.startDate && ` - ${event.endDate}`}
              </span>
            </div>
          )}

          {event.location && (
            <div className="flex items-center gap-2">
              <span className="text-purple-400">📍</span>
              <button
                onClick={() => openInGoogleMaps(event.location!)}
                className="text-sm text-left hover:text-blue-400 hover:underline transition-colors cursor-pointer"
                title="Ver en Google Maps"
              >
                {event.location}
              </button>
            </div>
          )}

          {event.period && (
            <div className="flex items-center gap-2">
              <span className="text-purple-400">🗓️</span>
              <span className="text-sm">{event.period}</span>
            </div>
          )}

          {event.category && (
            <div className="flex items-center gap-2">
              <span className="text-purple-400">🏷️</span>
              <span className="text-sm">{event.category}</span>
            </div>
          )}
        </div>

        {event.type && (
          <div className="mt-4">
            <span className="inline-block bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
              {event.type}
            </span>
          </div>
        )}
      </div>

      {/* Modal for full image view */}
      {shouldShowImage && (
        <ImageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageUrl={event.imageUrl!}
          imageAlt={event.imageAlt || event.title || 'Evento'}
          title={event.title || 'Evento'}
          eventData={{
            startDate: event.startDate || undefined,
            location: event.location || undefined
          }}
        />
      )}
    </div>
  );
};