import { useEffect } from 'react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  imageAlt: string;
  title: string;
  eventData?: {
    startDate?: string;
    location?: string;
  };
}

export const ImageModal = ({ isOpen, onClose, imageUrl, imageAlt, title, eventData }: ImageModalProps) => {
  const createEventSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 50);
  };

  const shareToWhatsApp = () => {
    const eventSlug = createEventSlug(title);
    const eventUrl = `https://kedada.vercel.app/?evento=${eventSlug}`;
    const message = `🎉 ¡Mira este evento en Kedada Almería! 🎉\n\n${title}${eventData?.startDate ? `\n📅 ${eventData.startDate}` : ''}${eventData?.location ? `\n📍 ${eventData.location}` : ''}\n\n🔗 Ver más: ${eventUrl}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <div className="mb-4 bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg max-w-full text-center">
          <h3 className="text-lg font-bold">{title}</h3>
        </div>

        {/* Image */}
        <img
          src={imageUrl}
          alt={imageAlt}
          className="max-w-full object-contain shadow-2xl mb-4"
          style={{ maxHeight: 'calc(100vh - 160px)' }}
        />

        {/* Action buttons */}
        <div className="flex gap-4">
          <button
            onClick={shareToWhatsApp}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full transition-colors duration-200"
            title="Compartir en WhatsApp"
          >
            Compartir
          </button>

          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 text-xl font-bold bg-gray-700 hover:bg-gray-600 rounded-full px-6 py-2 flex items-center justify-center transition-colors"
            aria-label="Cerrar imagen"
          >
            × Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};