import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/render';
import HomePage from './home-page';

describe('HomePage', () => {
  it('renders the heading', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /visualize your perfect colour/i,
    );
  });

  it('renders a link to the visualizer', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByRole('link', { name: /get started/i })).toHaveAttribute(
      'href',
      '/visualizer',
    );
  });
});
