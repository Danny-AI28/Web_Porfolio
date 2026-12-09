import { describe, expect, it } from 'vitest';
import { DASHBOARD_SURFACES } from '../data/portfolioData';
import {
  formatCopyValue,
  getEmbedHint,
  getVm2EmbedGuide,
  toRepoEvidencePath,
  toStaticEvidenceUrl,
} from './surfaceEmbed';

describe('surfaceEmbed policy', () => {
  it('derives both static URL and repo path from one evidence filename', () => {
    expect(toStaticEvidenceUrl('superset-marketing.png')).toBe('/evidence/superset-marketing.png');
    expect(toRepoEvidencePath('superset-marketing.png')).toBe(
      'public/evidence/superset-marketing.png',
    );
  });

  it('formats credential copy labels cleanly by locale', () => {
    expect(formatCopyValue('username', 'admin', 'vi')).toBe('TK: admin');
    expect(formatCopyValue('password', 'admin', 'en')).toBe('Pass: admin');
  });

  it('provides embed hints uniformly across all embed modes', () => {
    const marketing = DASHBOARD_SURFACES[0];
    expect(getEmbedHint(marketing, 'interactive', 'en')).toBe(marketing.summary.en);
    expect(getEmbedHint(marketing, 'iframe', 'vi')).toBe(marketing.framePolicyNote.vi);
    expect(getEmbedHint(marketing, 'evidence', 'en')).toContain('Evidence Vault');
  });

  it('provides official VM2 allow-embedding config snippet only for VM2 surfaces', () => {
    const supersetGuide = getVm2EmbedGuide('marketing', 'vi');
    expect(supersetGuide?.commands).toContain('PUBLIC_ROLE_LIKE');
    expect(supersetGuide?.commands).toContain('TALISMAN_ENABLED = False');

    const grafanaGuide = getVm2EmbedGuide('grafana', 'en');
    expect(grafanaGuide?.commands).toContain('GF_SECURITY_ALLOW_EMBEDDING=true');
    expect(grafanaGuide?.commands).toContain('GF_AUTH_ANONYMOUS_ENABLED=true');

    expect(getVm2EmbedGuide('airflow', 'en')).toBeNull();
    expect(getVm2EmbedGuide('api', 'en')).toBeNull();
  });
});
