import { describe, expect, it, beforeEach, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test/render';
import { CanvasArea } from '../canvas-area';
import { useVisualizerStore } from '../../../stores/visualizer-store';
import { FabricImage, Canvas } from 'fabric';

describe('CanvasArea', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useVisualizerStore.getState().reset();
  });

  it('renders nothing when no image is set', () => {
    const { container } = renderWithProviders(<CanvasArea />);
    expect(container.querySelector('[data-testid="canvas-container"]')).toBeNull();
  });

  it('renders canvas container when image is set', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    renderWithProviders(<CanvasArea />);
    expect(screen.getByTestId('canvas-container')).toBeInTheDocument();
  });

  it('renders a canvas element', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    const { container } = renderWithProviders(<CanvasArea />);
    expect(container.querySelector('canvas')).toBeInTheDocument();
  });

  it('loads image via FabricImage.fromURL when imageUrl is set', async () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    renderWithProviders(<CanvasArea />);

    // Wait for async image load
    await vi.waitFor(() => {
      expect(FabricImage.fromURL).toHaveBeenCalledWith('blob:http://localhost/test-image');
    });
  });

  it('shows before/after overlay when toggled', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
      showBeforeAfter: true,
    });

    renderWithProviders(<CanvasArea />);
    expect(screen.getByText('Before / After')).toBeInTheDocument();
  });

  it('does not show before/after overlay by default', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    renderWithProviders(<CanvasArea />);
    expect(screen.queryByText('Before / After')).not.toBeInTheDocument();
  });
});
