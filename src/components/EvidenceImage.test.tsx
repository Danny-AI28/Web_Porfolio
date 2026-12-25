import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvidenceImage } from './EvidenceImage';

describe('EvidenceImage zoom lightbox', () => {
  it('opens enlarged lightbox dialog when clicking the image and closes via Escape or button', () => {
    render(
      <EvidenceImage
        src="/evidence/airflow-dags.png"
        alt="Airflow 3 DAGs"
        className="h-40 w-full object-cover"
        fallback={<span>missing</span>}
      />,
    );

    const previewBtn = screen.getByRole('button', { name: /Airflow 3 DAGs/i });
    fireEvent.click(previewBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelector('img')).toHaveAttribute('src', '/evidence/airflow-dags.png');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(previewBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close enlarged image|Đóng/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders fallback without zoom trigger when image fails to load', () => {
    render(
      <EvidenceImage
        src="/evidence/missing.png"
        alt="Missing proof"
        className="h-40 w-full object-cover"
        fallback={<span>Chưa tải ảnh gốc</span>}
      />,
    );

    fireEvent.error(screen.getByAltText('Missing proof'));
    expect(screen.getByText('Chưa tải ảnh gốc')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
