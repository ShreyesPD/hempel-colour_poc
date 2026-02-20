import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/render';
import { RootLayout } from './root-layout';

describe('RootLayout', () => {
  it('renders the brand name', () => {
    renderWithProviders(<RootLayout />);
    expect(
      screen.getByText('Hempel Colour Visualizer'),
    ).toBeInTheDocument();
  });

  it('renders nav links', () => {
    renderWithProviders(<RootLayout />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Visualizer')).toBeInTheDocument();
  });

  it('renders colour accuracy disclaimer in footer', () => {
    renderWithProviders(<RootLayout />);
    expect(
      screen.getByText(/digital approximations/i),
    ).toBeInTheDocument();
  });
});
