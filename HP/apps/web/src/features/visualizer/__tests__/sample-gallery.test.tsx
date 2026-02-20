import { describe, expect, it, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { renderWithProviders } from '../../../test/render';
import { SampleGallery } from '../sample-gallery';
import { sampleRooms } from '../sample-rooms';
import { server } from '../../../test/mocks/server';

// Add MSW handlers for sample image URLs
beforeEach(() => {
  const sampleHandlers = sampleRooms.map((room) =>
    http.get(room.fullUrl, () => {
      return new HttpResponse(new Blob(['fake-png'], { type: 'image/png' }), {
        headers: { 'Content-Type': 'image/png' },
      });
    }),
  );
  server.use(...sampleHandlers);
});

describe('SampleGallery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all sample room thumbnails', () => {
    const onSelect = vi.fn();
    renderWithProviders(<SampleGallery onSelect={onSelect} />);

    for (const room of sampleRooms) {
      expect(screen.getByAltText(room.label)).toBeInTheDocument();
    }
  });

  it('renders the "Or try a sample room" text', () => {
    renderWithProviders(<SampleGallery onSelect={vi.fn()} />);
    expect(screen.getByText(/or try a sample room/i)).toBeInTheDocument();
  });

  it('has accessible labels for each sample button', () => {
    renderWithProviders(<SampleGallery onSelect={vi.fn()} />);

    for (const room of sampleRooms) {
      expect(
        screen.getByLabelText(`Load ${room.label} sample`),
      ).toBeInTheDocument();
    }
  });

  it('renders correct number of sample rooms', () => {
    renderWithProviders(<SampleGallery onSelect={vi.fn()} />);

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(sampleRooms.length);
  });

  it('calls onSelect when a sample is clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(<SampleGallery onSelect={onSelect} />);

    const firstButton = screen.getByLabelText(
      `Load ${sampleRooms[0]!.label} sample`,
    );
    await user.click(firstButton);

    await waitFor(() => {
      expect(onSelect).toHaveBeenCalledTimes(1);
    });
    expect(onSelect).toHaveBeenCalledWith(expect.any(File));
  });

  it('creates a File with correct name and type', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(<SampleGallery onSelect={onSelect} />);

    const firstButton = screen.getByLabelText(
      `Load ${sampleRooms[0]!.label} sample`,
    );
    await user.click(firstButton);

    await waitFor(() => {
      expect(onSelect).toHaveBeenCalled();
    });

    const file = onSelect.mock.calls[0]![0] as File;
    expect(file.name).toBe(`${sampleRooms[0]!.id}.png`);
    expect(file.type).toBe('image/png');
  });

  it('displays room labels', () => {
    renderWithProviders(<SampleGallery onSelect={vi.fn()} />);

    for (const room of sampleRooms) {
      expect(screen.getByText(room.label)).toBeInTheDocument();
    }
  });
});
