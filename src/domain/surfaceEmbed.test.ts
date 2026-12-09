import { describe, expect, it } from 'vitest';
import { getVm2EmbedGuide, toStaticEvidenceUrl } from './surfaceEmbed';

describe('surfaceEmbed policy', () => {
  it('converts public/ file paths into web-servable root paths', () => {
    expect(toStaticEvidenceUrl('public/evidence/superset-marketing.png')).toBe(
      '/evidence/superset-marketing.png',
    );
  });

  it('provides official VM2 allow-embedding config snippet for superset and grafana', () => {
    const supersetGuide = getVm2EmbedGuide('marketing', 'vi');
    expect(supersetGuide?.commands).toContain('PUBLIC_ROLE_LIKE');
    expect(supersetGuide?.commands).toContain('TALISMAN_ENABLED = False');

    const grafanaGuide = getVm2EmbedGuide('grafana', 'en');
    expect(grafanaGuide?.commands).toContain('GF_SECURITY_ALLOW_EMBEDDING=true');
    expect(grafanaGuide?.commands).toContain('GF_AUTH_ANONYMOUS_ENABLED=true');
  });

  it('returns null VM2 guide for FastAPI which already allows direct embed', () => {
    expect(getVm2EmbedGuide('api', 'en')).toBeNull();
  });
});
