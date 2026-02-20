import type { CollectionConfig } from 'payload';

export const Palettes: CollectionConfig = {
  slug: 'palettes',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'season', 'active'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'season', type: 'text' },
    { name: 'launchDate', type: 'date' },
    { name: 'active', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
    {
      name: 'colours',
      type: 'relationship',
      relationTo: 'colours',
      hasMany: true,
    },
  ],
};
