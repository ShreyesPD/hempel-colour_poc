import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import { ColourSwatch } from './colour-swatch';
import { mockColours } from '../../test/fixtures';

describe('ColourSwatch', () => {
  const colour = mockColours[0]!;

  it('renders with correct background colour', () => {
    renderWithProviders(<ColourSwatch colour={colour} />);
    const btn = screen.getByRole('button');
    expect(btn).toHaveStyle({ backgroundColor: colour.hex });
  });

  it('has accessible label', () => {
    renderWithProviders(<ColourSwatch colour={colour} />);
    expect(
      screen.getByLabelText(`${colour.name} (${colour.hex})`),
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(<ColourSwatch colour={colour} onClick={onClick} />);

    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledWith(colour);
  });

  it('shows selected state', () => {
    renderWithProviders(<ColourSwatch colour={colour} selected />);
    const btn = screen.getByRole('button');
    expect(btn.className).toContain('border-blue-600');
  });
});
