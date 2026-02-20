import type { CollectionConfig } from 'payload';

export const Colours: CollectionConfig = {
  slug: 'colours',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['sku', 'name', 'hex', 'finish', 'active'],
  },
  fields: [
    { name: 'sku', type: 'text', required: true, unique: true },
    { name: 'name', type: 'text', required: true },
    {
      name: 'collection',
      type: 'relationship',
      relationTo: 'palettes',
      required: true,
    },
    { name: 'hex', type: 'text', required: true },
    {
      name: 'rgb',
      type: 'group',
      fields: [
        { name: 'r', type: 'number', required: true, min: 0, max: 255 },
        { name: 'g', type: 'number', required: true, min: 0, max: 255 },
        { name: 'b', type: 'number', required: true, min: 0, max: 255 },
      ],
    },
    {
      name: 'lab',
      type: 'group',
      fields: [
        { name: 'l', type: 'number', required: true, min: 0, max: 100 },
        { name: 'a', type: 'number', required: true, min: -128, max: 127 },
        { name: 'b', type: 'number', required: true, min: -128, max: 127 },
      ],
    },
    { name: 'lrv', type: 'number', min: 0, max: 100 },
    {
      name: 'finish',
      type: 'select',
      required: true,
      options: [
        { label: 'Matte', value: 'matte' },
        { label: 'Satin', value: 'satin' },
        { label: 'Gloss', value: 'gloss' },
        { label: 'Semi-Gloss', value: 'semi-gloss' },
      ],
    },
    { name: 'productCodes', type: 'array', fields: [{ name: 'code', type: 'text' }] },
    { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text' }] },
    { name: 'active', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
    {
      name: 'coordinatingColours',
      type: 'relationship',
      relationTo: 'colours',
      hasMany: true,
    },
  ],
};
