import { describe, expect, it } from 'vitest';
import { colours, palettes, media, adminUsers } from '../schema.js';
import { getTableName } from 'drizzle-orm';

describe('Database schema', () => {
  it('palettes table has correct name', () => {
    expect(getTableName(palettes)).toBe('palettes');
  });

  it('colours table has correct name', () => {
    expect(getTableName(colours)).toBe('colours');
  });

  it('media table has correct name', () => {
    expect(getTableName(media)).toBe('media');
  });

  it('admin_users table has correct name', () => {
    expect(getTableName(adminUsers)).toBe('admin_users');
  });

  it('colours table has expected columns', () => {
    const columnNames = Object.keys(colours);
    expect(columnNames).toContain('sku');
    expect(columnNames).toContain('name');
    expect(columnNames).toContain('paletteId');
    expect(columnNames).toContain('hex');
    expect(columnNames).toContain('rgbR');
    expect(columnNames).toContain('rgbG');
    expect(columnNames).toContain('rgbB');
    expect(columnNames).toContain('labL');
    expect(columnNames).toContain('labA');
    expect(columnNames).toContain('labB');
    expect(columnNames).toContain('lrv');
    expect(columnNames).toContain('finish');
    expect(columnNames).toContain('active');
  });

  it('palettes table has expected columns', () => {
    const columnNames = Object.keys(palettes);
    expect(columnNames).toContain('name');
    expect(columnNames).toContain('description');
    expect(columnNames).toContain('season');
    expect(columnNames).toContain('active');
    expect(columnNames).toContain('sortOrder');
  });

  it('adminUsers table has role column', () => {
    const columnNames = Object.keys(adminUsers);
    expect(columnNames).toContain('role');
    expect(columnNames).toContain('email');
    expect(columnNames).toContain('passwordHash');
  });
});
