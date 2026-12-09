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

  it('renders flagship project title, full author CV sections, and all 5 dashboard tabs', () => {
    render(<App />);

    expect(screen.getByText('Multi-Cloud Game Analytics & UA Pipeline')).toBeInTheDocument();
    expect(screen.getAllByText('Nguyen Doan Hai Duong').length).toBeGreaterThanOrEqual(2);

    // Experience, Education, Awards, Skills, and Additional Projects from CV
    expect(screen.getByText('Nha Be Garment Corporation')).toBeInTheDocument();
    expect(screen.getByText('VNUHCM – University of Science')).toBeInTheDocument();
    expect(screen.getByText('A Prize — UEH Young Researcher Award 2025')).toBeInTheDocument();
    expect(screen.getByText('Top 100 US-UK Artists – YouTube ELT Pipeline')).toBeInTheDocument();
    expect(screen.getByText(/PostgreSQL · Google BigQuery · AWS Redshift/i)).toBeInTheDocument();

    // All 5 Dashboard Surface tabs
    expect(screen.getByRole('button', { name: /Superset: Marketing UA/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Superset: Player Behavior/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Airflow 3: Orchestration/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Grafana: Infra Monitor/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /FastAPI Swagger & Gold API/i })).toBeInTheDocument();
  });

  it('toggles language between Vietnamese and English including credential labels', () => {
    render(<App />);

    expect(screen.getByText('Kiến trúc Multi-Cloud Medallion')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'TK: admin' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /VI \/ EN/i }));

    expect(screen.getByText('Multi-Cloud Medallion Architecture')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'User: admin' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pass: admin' })).toBeInTheDocument();
  });

  it('switches across all 5 dashboard surfaces, embed modes, and FastAPI live endpoint query', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify({ table: 'gold.user_daily', count: 1, data: [{ dau: 500 }] }), {
          status: 200,
        }),
      );

    render(<App />);

    // Behavior tab
    fireEvent.click(screen.getByRole('button', { name: /Superset: Player Behavior/i }));
    expect(screen.getByText(/Phễu hành trình người chơi/i)).toBeInTheDocument();

    // Airflow tab
    fireEvent.click(screen.getByRole('button', { name: /Airflow 3: Orchestration/i }));
    expect(screen.getAllByText('customer_behavior_etl').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('gold_mart_build')).toBeInTheDocument();

    // Grafana + Live Iframe + Evidence Snapshot modes
    fireEvent.click(screen.getByRole('button', { name: /Grafana: Infra Monitor/i }));
    fireEvent.click(screen.getByRole('button', { name: /Live Iframe/i }));
    expect(screen.getByText(/GF_SECURITY_ALLOW_EMBEDDING=true/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Minh chứng/i }));
    expect(screen.getAllByText(/public\/evidence\/grafana-monitor\.png/i).length).toBeGreaterThanOrEqual(1);

    // FastAPI tab + filter + live fetch
    fireEvent.click(screen.getByRole('button', { name: /FastAPI Swagger & Gold API/i }));
    fireEvent.click(screen.getByRole('button', { name: /Interactive Preview/i }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/user-daily' }));
    expect(screen.getByText(/gold\.user_daily \(sort: event_date\)/i)).toBeInTheDocument();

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
    fetchSpy.mockRestore();
  });

  it('persists Evidence Vault notes and recovers image display after static fallback error', () => {
    const { unmount } = render(<App />);

    const noteInputs = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i);
    fireEvent.change(noteInputs[0], { target: { value: 'Green run verified at 07:10' } });

    // Simulate static image error -> shows placeholder, then verify remount retains persisted note
    const firstImg = screen.getByAltText('Superset Marketing UA Dashboard');
    fireEvent.error(firstImg);
    expect(screen.getByText('public/evidence/superset-marketing.png')).toBeInTheDocument();

    unmount();
    render(<App />);
    const persistedInputs = screen.getAllByPlaceholderText(/Ghi chú minh chứng/i) as HTMLInputElement[];
    expect(persistedInputs[0].value).toBe('Green run verified at 07:10');
  });
});
