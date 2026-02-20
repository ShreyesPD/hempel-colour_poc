import { useCallback, useRef, useState } from 'react';
import { IMAGE_LIMITS } from '@hempel/shared/constants';

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isProcessing?: boolean;
  processingError?: string | null;
}

export function UploadZone({
  onUpload,
  isProcessing = false,
  processingError = null,
}: UploadZoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = useCallback((file: File): string | null => {
    const acceptedTypes = IMAGE_LIMITS.ACCEPTED_FORMATS as readonly string[];
    if (!acceptedTypes.includes(file.type)) {
      return 'Only JPEG and PNG images are supported.';
    }
    if (file.size > IMAGE_LIMITS.MAX_FILE_SIZE_MB * 1024 * 1024) {
      return `File must be under ${IMAGE_LIMITS.MAX_FILE_SIZE_MB} MB.`;
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      const err = validate(file);
      if (err) {
        setError(err);
        return;
      }
      setError(null);
      onUpload(file);
    },
    [validate, onUpload],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const displayError = error || processingError;

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
        dragActive
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-300 bg-gray-50 hover:border-gray-400'
      } ${isProcessing ? 'pointer-events-none opacity-60' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      aria-label="Upload image"
      onClick={() => !isProcessing && inputRef.current?.click()}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isProcessing)
          inputRef.current?.click();
      }}
    >
      {isProcessing ? (
        <div className="flex flex-col items-center gap-3">
          <div
            className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"
            role="status"
            aria-label="Processing image"
          />
          <p className="text-sm font-medium text-gray-600">
            Processing image...
          </p>
        </div>
      ) : (
        <>
          <div className="text-4xl text-gray-300">&#128247;</div>
          <div>
            <p className="text-sm font-medium text-gray-700">
              Drop your room photo here
            </p>
            <p className="mt-1 text-xs text-gray-400">
              or click to browse (JPEG/PNG, max {IMAGE_LIMITS.MAX_FILE_SIZE_MB}{' '}
              MB)
            </p>
          </div>
        </>
      )}
      {displayError && (
        <p className="text-sm text-red-500" role="alert">
          {displayError}
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={handleChange}
        aria-hidden="true"
      />
    </div>
  );
}
