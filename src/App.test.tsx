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

describe('King Studio Portfolio App v2', () => {
  beforeEach(() => {
    installFakeStorage();
  });

  it('defaults to Overview & Architecture without personal CV section', () => {
    render(<App />);

    expect(
      screen.getByText('Tổng thể & Kiến trúc King Studio Data Platform'),
    ).toBeInTheDocument();
    expect(screen.getByText('Mục tiêu bài toán')).toBeInTheDocument();
    expect(screen.getByText('Khó khăn khi thực hiện')).toBeInTheDocument();

    // Personal CV content removed per feedback
    expect(screen.queryByText('Nguyen Doan Hai Duong')).not.toBeInTheDocument();
    expect(screen.queryByText('Nha Be Garment Corporation')).not.toBeInTheDocument();
  });

  it('switches between the 4 top-level sections and toggles VI/EN language', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /VI \/ EN/i }));
    expect(
      screen.getByText('King Studio Data Platform — Overview & Architecture'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Pipeline Code Lib/i }));
    expect(screen.getByText(/Pipeline Engineering Library \(dag_function_lib\)/i)).toBeInTheDocument();
  });

  it('renders Dashboards + Airflow + API + Grafana tab with all 5 surfaces and live FastAPI test', async () => {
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

    // Save the live response snapshot and verify it persists after switching tabs
    fireEvent.click(screen.getByRole('button', { name: /Lưu kết quả/i }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/ua-roas' }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/user-daily' }));
    expect(screen.getByText(/SAVED SNAPSHOT/i)).toBeInTheDocument();
    expect(screen.getByText(/"dau": 500/i)).toBeInTheDocument();

    fetchSpy.mockRestore();
  });

  it('paginates across 13 dag_function_lib modules and filters functions by def name', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Tâm đắc Pipeline/i }));

    expect(screen.getByText(/Trang 1 \/ 13 — dags\/common\/alerts\.py/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    expect(screen.getByText(/Trang 5 \/ 13 — dags\/customer_behavior\/Load_silver\.py/i)).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/Tìm nhanh hàm def/i), {
      target: { value: 'def check_data_contract' },
    });
    expect(screen.getByText(/Trang 1 \/ 1 — dags\/gold\/mart_builder\.py/i)).toBeInTheDocument();
  });

  it('splits Evidence Vault into Collected vs Missing items with numbered pagination and note persistence', () => {
    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Minh chứng/i }));

    expect(screen.getByRole('button', { name: /Đã có \(6\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Còn thiếu \(6\)/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Còn thiếu \(6\)/i }));
    expect(
      screen.getByText(/Query COUNT\(\*\) GROUP BY report_date & Schema tầng ads/i),
    ).toBeInTheDocument();

    const noteInputs = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i);
    fireEvent.change(noteInputs[0], { target: { value: 'Need COUNT(*) screenshot' } });

    unmount();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Minh chứng/i }));
    fireEvent.click(screen.getByRole('button', { name: /Còn thiếu \(6\)/i }));
    const persisted = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i) as HTMLInputElement[];
    expect(persisted[0].value).toBe('Need COUNT(*) screenshot');
  });
});
