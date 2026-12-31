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

  it('renders single-page editorial flow with 27-day runs, 3 challenges, and no Pipeline or CV bloat', () => {
    render(<App />);

    expect(
      screen.getByText(
        /Theo dõi hiệu quả quảng cáo và hành vi người chơi của 10 game trên cùng một Dashboard/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/Một buổi sáng dữ liệu chạy như thế nào\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Hai dashboard trả lời hai câu hỏi lớn/i)).toBeInTheDocument();
    expect(
      screen.getByText(/27 ngày chạy tự động, 2 ngày gặp lỗi và cách mình xử lý/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Cách mình theo dõi máy chủ qua Grafana \+ Prometheus/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Ba điểm khó nhất khi làm dự án và cách mình giải quyết/i),
    ).toBeInTheDocument();
    expect(screen.getByText('25/27')).toBeInTheDocument();
    expect(screen.getByText(/Trải nghiệm trực tiếp hệ thống/i)).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /Tâm đắc Pipeline/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Nguyễn Đoàn Hải Dương/i)).not.toBeInTheDocument();
    expect(screen.queryByText('Nguyen Doan Hai Duong')).not.toBeInTheDocument();
  });

  it('supports keyboard and click switching in the 6-step data flow tablist and VI/EN toggle', () => {
    render(<App />);

    // Default active step is "06:00 Kéo dữ liệu" (Airflow)
    const extractTab = screen.getByRole('tab', { name: /Kéo dữ liệu/i });
    expect(extractTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText(/Đúng 6h sáng, 2 luồng kéo dữ liệu chạy song song/i),
    ).toBeInTheDocument();

    // ArrowRight moves sequentially to S3 -> Silver SQL transform
    fireEvent.keyDown(extractTab, { key: 'ArrowRight' });
    expect(
      screen.getByText(/Lưu giữ nguyên bản gốc lên S3 để dễ sửa khi cần/i),
    ).toBeInTheDocument();

    const cleanTab = screen.getByRole('tab', { name: /Làm sạch/i });
    fireEvent.click(cleanTab);
    expect(screen.getByText(/Biến dữ liệu thô rối rắm thành các bảng rõ ràng/i)).toBeInTheDocument();
    expect(screen.getByText(/Trước: một sự kiện trong game lồng nhiều lớp JSON/i)).toBeInTheDocument();

    // VI / EN toggle updates headings and anchor labels
    fireEvent.click(screen.getByRole('button', { name: /Switch to English/i }));
    expect(
      screen.getByText(
        /Track ad performance and player behavior for 10 games on one unified Dashboard/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/How the morning pipeline runs step by step/i)).toBeInTheDocument();
  });

  it('renders all 5 workbench surfaces, supports flagship shortcuts, and saves FastAPI snapshot', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify({ table: 'gold.user_daily', count: 1, data: [{ dau: 500 }] }), {
          status: 200,
        }),
      );

    render(<App />);

    expect(screen.getByRole('button', { name: /Superset: Marketing UA/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Superset: Player Behavior/i })).toBeInTheDocument();

    // Clicking the Behavior flagship button switches the active surface cleanly
    fireEvent.click(screen.getByRole('button', { name: /Xem chi tiết dashboard Người chơi/i }));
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

  it('keeps the full evidence vault intact with zoom modal and persistent notes', () => {
    const { unmount } = render(<App />);

    expect(screen.getByText(/14 ảnh minh chứng/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Đã có/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Còn thiếu/i })).not.toBeInTheDocument();

    const firstZoomTrigger = screen.getByRole('button', {
      name: /Zoom Redshift Query Editor v2 — Gold \(5 bảng\)/i,
    });
    fireEvent.click(firstZoomTrigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close enlarged image/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const noteInputs = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i);
    fireEvent.change(noteInputs[0], { target: { value: 'Verified Redshift gold tables' } });

    unmount();
    render(<App />);
    const persisted = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i) as HTMLInputElement[];
    expect(persisted[0].value).toBe('Verified Redshift gold tables');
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
    expect(screen.getByText(/15 ảnh minh chứng/i)).toBeInTheDocument();

    unmount();
    render(<App />);
    expect(screen.getByText('Discord SLA Alert Proof')).toBeInTheDocument();

    Object.defineProperty(globalThis, 'FileReader', {
      configurable: true,
      value: originalFileReader,
    });
  });
});
