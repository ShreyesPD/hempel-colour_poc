import { useCallback, useState } from 'react';
import { sampleRooms, type SampleRoom } from './sample-rooms';

interface SampleGalleryProps {
  onSelect: (file: File) => void;
}

export function SampleGallery({ onSelect }: SampleGalleryProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleSelect = useCallback(
    async (room: SampleRoom) => {
      setLoadingId(room.id);
      try {
        const response = await fetch(room.fullUrl);
        const blob = await response.blob();
        const file = new File([blob], `${room.id}.png`, { type: 'image/png' });
        onSelect(file);
      } finally {
        setLoadingId(null);
      }
    },
    [onSelect],
  );

  return (
    <div className="mt-8">
      <p className="mb-3 text-center text-sm text-gray-500">
        Or try a sample room
      </p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {sampleRooms.map((room) => (
          <button
            key={room.id}
            type="button"
            onClick={() => handleSelect(room)}
            disabled={loadingId !== null}
            className="group flex flex-col items-center gap-1.5 rounded-lg border border-gray-200 p-2 transition-colors hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50"
            aria-label={`Load ${room.label} sample`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-gray-100">
              <img
                src={room.thumbnailUrl}
                alt={room.label}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              {loadingId === room.id && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                  <div
                    className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600"
                    role="status"
                    aria-label="Loading sample"
                  />
                </div>
              )}
            </div>
            <span className="text-xs text-gray-600 group-hover:text-blue-700">
              {room.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
