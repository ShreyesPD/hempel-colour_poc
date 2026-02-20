import { describe, expect, it, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/render';
import VisualizerPage from './visualizer-page';
import { useVisualizerStore } from '../../stores/visualizer-store';

describe('VisualizerPage', () => {
  beforeEach(() => {
    useVisualizerStore.getState().reset();
  });

  it('shows upload zone when no image', () => {
    renderWithProviders(<VisualizerPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /colour visualizer/i,
    );
    expect(screen.getByLabelText(/upload image/i)).toBeInTheDocument();
  });

  it('shows canvas and toolbar when image is set', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    renderWithProviders(<VisualizerPage />);
    expect(screen.getByTestId('canvas-container')).toBeInTheDocument();
    expect(screen.getByLabelText(/zoom in/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/zoom out/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/undo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/redo/i)).toBeInTheDocument();
    expect(screen.getByText(/before\/after/i)).toBeInTheDocument();
  });

  it('shows surface panel with empty state', () => {
    useVisualizerStore.setState({
      imageUrl: 'blob:http://localhost/test-image',
      imageFile: new File([''], 'test.jpg', { type: 'image/jpeg' }),
    });

    renderWithProviders(<VisualizerPage />);
    expect(
      screen.getByText(/click anywhere on the image to add a surface/i),
    ).toBeInTheDocument();
  });
});
