import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import { ColourGrid } from './colour-grid';
import { mockColours } from '../../test/fixtures';

describe('ColourGrid', () => {
  it('renders swatches for each colour', () => {
    renderWithProviders(<ColourGrid colours={mockColours} />);
    const swatches = screen.getAllByRole('button');
    expect(swatches).toHaveLength(mockColours.length);
  });

  it('shows empty state when no colours', () => {
    renderWithProviders(<ColourGrid colours={[]} />);
    expect(screen.getByText(/no colours found/i)).toBeInTheDocument();
  });

  it('calls onSelect when a swatch is clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(
      <ColourGrid colours={mockColours} onSelect={onSelect} />,
    );

    await user.click(screen.getAllByRole('button')[0]!);
    expect(onSelect).toHaveBeenCalledWith(mockColours[0]);
  });
});
