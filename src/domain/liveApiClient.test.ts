import { describe, expect, it, vi } from 'vitest';
import { createGoldApiClient, type FetchLike } from './liveApiClient';

describe('createGoldApiClient', () => {
  it('queries the endpoint with limit, offset, optional game_name and x-api-key header', async () => {
    const fakeFetch = vi.fn<FetchLike>(async () =>
      new Response(JSON.stringify({ table: 'gold.ua_roas_daily', count: 1, data: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const client = createGoldApiClient(fakeFetch, 'http://85.211.196.207:8000');
    const result = await client.queryEndpoint('/api/v1/ua-roas', {
      apiKey: 'secret-key',
      gameName: 'Candy Crush Saga',
      locale: 'en',
    });

    expect(fakeFetch).toHaveBeenCalledTimes(1);
    const [calledUrl, init] = fakeFetch.mock.calls[0];
    expect(calledUrl).toBe(
      'http://85.211.196.207:8000/api/v1/ua-roas?limit=5&offset=0&game_name=Candy+Crush+Saga',
    );
    expect(init?.headers).toEqual({ 'x-api-key': 'secret-key' });
    expect(result.ok).toBe(true);
    expect(result.formattedBody).toContain('"table": "gold.ua_roas_daily"');
  });

  it('returns structured HTTP error when server rejects the request', async () => {
    const fakeFetch = vi.fn(async () => new Response('Forbidden', { status: 403 }));
    const client = createGoldApiClient(fakeFetch, 'http://85.211.196.207:8000');

    const result = await client.queryEndpoint('/api/v1/user-daily', {
      apiKey: '',
      gameName: '',
      locale: 'vi',
    });

    expect(result.ok).toBe(false);
    expect(result.formattedBody).toBe('HTTP 403: Forbidden');
  });

  it('returns localized FinOps offline message when network fails', async () => {
    const fakeFetch = vi.fn(async () => {
      throw new Error('Failed to fetch');
    });
    const client = createGoldApiClient(fakeFetch, 'http://85.211.196.207:8000');

    const result = await client.queryEndpoint('/api/v1/revenue', {
      apiKey: '',
      gameName: '',
      locale: 'vi',
    });

    expect(result.ok).toBe(false);
    expect(result.formattedBody).toContain('05:30–11:00 VN');
    expect(result.formattedBody).toContain('Failed to fetch');
  });
});
