import { useCallback } from 'react';
import type { Colour } from '@hempel/shared/types';
import { useVisualizerStore } from '../../stores/visualizer-store';
import { useColourStore } from '../../stores/colour-store';
import { UploadZone } from './upload-zone';
import { CanvasArea } from './canvas-area';
import { Toolbar } from './toolbar';
import { SurfacePanel } from './surface-panel';
import { SampleGallery } from './sample-gallery';
import { ColourPanel } from '../colours/colour-panel';

export default function VisualizerPage() {
  const {
    imageUrl,
    isProcessing,
    processingError,
    activeSurfaceId,
    setImage,
    applySurfaceColour,
  } = useVisualizerStore();
  const { selectColour } = useColourStore();

  const handleApply = useCallback(
    (colour: Colour) => {
      selectColour(colour);
      if (activeSurfaceId) {
        applySurfaceColour(activeSurfaceId, colour);
      }
    },
    [activeSurfaceId, applySurfaceColour, selectColour],
  );

  if (!imageUrl) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Colour Visualizer
        </h1>
        <UploadZone
          onUpload={setImage}
          isProcessing={isProcessing}
          processingError={processingError}
        />
        {!isProcessing && <SampleGallery onSelect={setImage} />}
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-7rem)] flex-col gap-3 p-4 lg:flex-row">
      {/* Main canvas area */}
      <div className="flex flex-1 flex-col gap-3">
        <Toolbar />
        <CanvasArea />
        <SurfacePanel />
      </div>

      {/* Colour panel sidebar */}
      <aside className="w-full shrink-0 overflow-y-auto rounded-lg border border-gray-200 lg:w-80">
        <ColourPanel onApply={handleApply} />
      </aside>
    </div>
  );
}
