import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import { ColourDetail } from './colour-detail';
import { mockColours } from '../../test/fixtures';

describe('ColourDetail', () => {
  const colour = mockColours[0]!;

  it('renders colour name and SKU', () => {
    renderWithProviders(<ColourDetail colour={colour} />);
    expect(screen.getByText(colour.name)).toBeInTheDocument();
    expect(screen.getByText(colour.sku)).toBeInTheDocument();
  });

  it('renders hex and RGB values', () => {
    renderWithProviders(<ColourDetail colour={colour} />);
    expect(screen.getByText(colour.hex)).toBeInTheDocument();
    expect(
      screen.getByText(`RGB(${colour.rgb.r}, ${colour.rgb.g}, ${colour.rgb.b})`),
    ).toBeInTheDocument();
  });

  it('renders tags', () => {
    renderWithProviders(<ColourDetail colour={colour} />);
    colour.tags?.forEach((tag) => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  it('renders apply button and calls onApply', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    renderWithProviders(<ColourDetail colour={colour} onApply={onApply} />);

    await user.click(screen.getByText(/apply to surface/i));
    expect(onApply).toHaveBeenCalledWith(colour);
  });

  it('hides apply button when no onApply', () => {
    renderWithProviders(<ColourDetail colour={colour} />);
    expect(screen.queryByText(/apply to surface/i)).not.toBeInTheDocument();
  });
});
