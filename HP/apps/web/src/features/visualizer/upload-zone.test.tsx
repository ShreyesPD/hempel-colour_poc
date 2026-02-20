import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import { UploadZone } from './upload-zone';

describe('UploadZone', () => {
  it('renders drop zone text', () => {
    renderWithProviders(<UploadZone onUpload={vi.fn()} />);
    expect(screen.getByText(/drop your room photo/i)).toBeInTheDocument();
  });

  it('has an accessible button role', () => {
    renderWithProviders(<UploadZone onUpload={vi.fn()} />);
    expect(screen.getByLabelText(/upload image/i)).toBeInTheDocument();
  });

  it('shows error for invalid file type', () => {
    const onUpload = vi.fn();
    renderWithProviders(<UploadZone onUpload={onUpload} />);

    const input = document.querySelector('input[type="file"]')!;
    const invalidFile = new File(['test'], 'test.gif', { type: 'image/gif' });

    // Use fireEvent to bypass the accept attribute filtering that userEvent enforces
    fireEvent.change(input, { target: { files: [invalidFile] } });

    expect(screen.getByRole('alert')).toHaveTextContent(
      /only jpeg and png/i,
    );
    expect(onUpload).not.toHaveBeenCalled();
  });

  it('calls onUpload for valid file', async () => {
    const user = userEvent.setup();
    const onUpload = vi.fn();
    renderWithProviders(<UploadZone onUpload={onUpload} />);

    const input = document.querySelector('input[type="file"]')!;
    const validFile = new File(['test'], 'room.jpg', { type: 'image/jpeg' });
    await user.upload(input as HTMLInputElement, validFile);

    expect(onUpload).toHaveBeenCalledWith(validFile);
  });
});
