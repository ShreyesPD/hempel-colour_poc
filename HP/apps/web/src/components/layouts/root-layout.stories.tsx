import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router';
import { RootLayout } from './root-layout';

const meta: Meta<typeof RootLayout> = {
  title: 'Layouts/RootLayout',
  component: RootLayout,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RootLayout>;

export const Default: Story = {};
