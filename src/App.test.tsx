import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('King Studio Portfolio App', () => {
  it('renders flagship project title, author CV profile, and all 5 dashboard tabs', () => {
    render(<App />);

    expect(screen.getByText('Multi-Cloud Game Analytics & UA Pipeline')).toBeInTheDocument();
    expect(screen.getAllByText('Nguyen Doan Hai Duong').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Nha Be Garment Corporation')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /Superset: Marketing UA/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Superset: Player Behavior/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Airflow 3: Orchestration/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Grafana: Infra Monitor/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /FastAPI Swagger & Gold API/i })).toBeInTheDocument();
  });

  it('toggles language between Vietnamese and English', () => {
    render(<App />);

    expect(screen.getByText('Kiến trúc Multi-Cloud Medallion')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /VI \/ EN/i }));
    expect(screen.getByText('Multi-Cloud Medallion Architecture')).toBeInTheDocument();
  });

  it('switches dashboard surfaces and embed modes including Live Iframe VM2 guide and FastAPI Gold endpoints', () => {
    render(<App />);

    // Switch to Airflow 3 tab and verify DAG preview renders
    fireEvent.click(screen.getByRole('button', { name: /Airflow 3: Orchestration/i }));
    expect(screen.getAllByText('customer_behavior_etl').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('gold_mart_build')).toBeInTheDocument();

    // Switch to Grafana and turn on Live Iframe to inspect official VM2 embed snippet
    fireEvent.click(screen.getByRole('button', { name: /Grafana: Infra Monitor/i }));
    fireEvent.click(screen.getByRole('button', { name: /Live Iframe/i }));
    expect(screen.getByText(/GF_SECURITY_ALLOW_EMBEDDING=true/i)).toBeInTheDocument();

    // Switch to FastAPI tab in Preview mode and switch endpoint to /api/v1/user-daily
    fireEvent.click(screen.getByRole('button', { name: /FastAPI Swagger & Gold API/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Preview$/i }));
    fireEvent.click(screen.getByRole('button', { name: '/api/v1/user-daily' }));
    expect(screen.getByText(/gold\.user_daily \(sort: event_date\)/i)).toBeInTheDocument();
  });
});
