import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

function installFakeStorage() {
  const map = new Map<string, string>();
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => map.set(key, value),
      removeItem: (key: string) => map.delete(key),
      clear: () => map.clear(),
    },
  });
}

describe('King Studio Portfolio App', () => {
  beforeEach(() => {
    installFakeStorage();
  });

  it('defaults to Overview & Architecture with 3 top-level tabs and no Pipeline or CV sections', () => {
    render(<App />);

    expect(
      screen.getByText('Tổng thể & Kiến trúc King Studio Data Platform'),
    ).toBeInTheDocument();
    expect(screen.getByText('Mục tiêu bài toán')).toBeInTheDocument();
    expect(screen.getByText('Khó khăn khi thực hiện')).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /Tâm đắc Pipeline/i })).not.toBeInTheDocument();
    expect(screen.queryByText('Nguyen Doan Hai Duong')).not.toBeInTheDocument();
  });

  it('switches between the 3 top-level sections and toggles VI/EN language', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /VI \/ EN/i }));
    expect(
      screen.getByText('King Studio Data Platform — Overview & Architecture'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Dashboards \+ Airflow \+ API \+ Grafana/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Evidence$/i })).toBeInTheDocument();
  });

  it('renders Dashboards + Airflow + API + Grafana tab with all 5 surfaces and saves FastAPI snapshot', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify({ table: 'gold.user_daily', count: 1, data: [{ dau: 500 }] }), {
          status: 200,
        }),
      );

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Dashboard \+ Airflow \+ API \+ Grafana/i }));

    expect(screen.getByRole('button', { name: /Superset: Marketing UA/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Superset: Player Behavior/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Airflow 3: Orchestration/i }));
    expect(screen.getAllByText('customer_behavior_etl').length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('button', { name: /FastAPI Swagger & Gold API/i }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/user-daily' }));
    fireEvent.change(screen.getByPlaceholderText(/game_name/i), {
      target: { value: 'Candy Crush Saga' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Test Live API/i }));

    await waitFor(() => {
      expect(screen.getByText(/"dau": 500/i)).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://game.malaysiawest.cloudapp.azure.com/api/v1/user-daily?limit=5&offset=0&game_name=Candy+Crush+Saga',
      expect.any(Object),
    );

    fireEvent.click(screen.getByRole('button', { name: /Lưu kết quả/i }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/ua-roas' }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/user-daily' }));
    expect(screen.getByText(/SAVED SNAPSHOT/i)).toBeInTheDocument();
    expect(screen.getByText(/"dau": 500/i)).toBeInTheDocument();

    fetchSpy.mockRestore();
  });

  it('splits Evidence Vault into Collected vs Missing, persists notes, and zooms evidence images on click', () => {
    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Minh chứng$/i }));

    expect(screen.getByRole('button', { name: /Đã có \(14\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Còn thiếu \(3\)/i })).toBeInTheDocument();

    // Clicking an evidence image opens the enlarged lightbox modal
    const firstZoomTrigger = screen.getByRole('button', {
      name: /Zoom Redshift Query Editor v2 — Gold \(5 bảng\)/i,
    });
    fireEvent.click(firstZoomTrigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close enlarged image/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Còn thiếu \(3\)/i }));
    expect(
      screen.getByText(/Chi tiết CD Run thành công & Pull Request \(PR\) đã merge/i),
    ).toBeInTheDocument();

    const noteInputs = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i);
    fireEvent.change(noteInputs[0], { target: { value: 'Need merged PR & CD detail screenshot' } });

    unmount();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Minh chứng$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Còn thiếu \(3\)/i }));
    const persisted = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i) as HTMLInputElement[];
    expect(persisted[0].value).toBe('Need merged PR & CD detail screenshot');
  });

  it('creates a new custom evidence card with uploaded image and keeps it persisted', async () => {
    const originalFileReader = globalThis.FileReader;
    class FakeFileReader {
      result: string | null = null;
      onload: (() => void) | null = null;
      readAsDataURL() {
        this.result = 'data:image/png;base64,newcustom';
        this.onload?.();
      }
    }
    Object.defineProperty(globalThis, 'FileReader', {
      configurable: true,
      value: FakeFileReader,
    });

    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Minh chứng$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Thêm minh chứng mới/i }));

    fireEvent.change(screen.getByPlaceholderText(/Tiêu đề minh chứng/i), {
      target: { value: 'Discord SLA Alert Proof' },
    });
    const file = new File(['png'], 'discord-sla.png', { type: 'image/png' });
    fireEvent.change(screen.getByLabelText(/Choose custom evidence image/i), {
      target: { files: [file] },
    });
    fireEvent.click(screen.getByRole('button', { name: /Lưu minh chứng/i }));

    expect(screen.getByText('Discord SLA Alert Proof')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tất cả \(18\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Đã có \(15\)/i })).toBeInTheDocument();

    unmount();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Minh chứng$/i }));
    expect(screen.getByText('Discord SLA Alert Proof')).toBeInTheDocument();

    Object.defineProperty(globalThis, 'FileReader', {
      configurable: true,
      value: originalFileReader,
    });
  });
});
