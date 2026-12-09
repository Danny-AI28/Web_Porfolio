import type { DashboardSurface, EmbedMode, Locale } from '../data/portfolioData';

export interface Vm2EmbedGuide {
  title: string;
  commands: string;
}

export function toStaticEvidenceUrl(evidenceFile: string): string {
  return `/evidence/${evidenceFile}`;
}

export function toRepoEvidencePath(evidenceFile: string): string {
  return `public/evidence/${evidenceFile}`;
}

export function formatCopyValue(
  kind: 'username' | 'password',
  value: string,
  locale: Locale,
): string {
  const prefix =
    locale === 'vi'
      ? kind === 'username'
        ? 'TK'
        : 'MK'
      : kind === 'username'
        ? 'User'
        : 'Pass';
  return `${prefix}: ${value}`;
}

export function getEmbedHint(
  surface: DashboardSurface,
  mode: EmbedMode,
  locale: Locale,
): string {
  if (mode === 'iframe') {
    return surface.framePolicyNote[locale];
  }
  if (mode === 'evidence') {
    return locale === 'vi'
      ? 'Ảnh minh chứng dùng khi Azure VM tắt. Tải ảnh tại mục Minh chứng bên dưới hoặc lưu file vào:'
      : 'Archived screenshot used when Azure VMs are off. Upload below in Evidence Vault or place file at:';
  }
  return surface.summary[locale];
}

export function getVm2EmbedGuide(
  surfaceId: DashboardSurface['id'],
  locale: Locale,
): Vm2EmbedGuide | null {
  if (surfaceId === 'marketing' || surfaceId === 'behavior') {
    return {
      title:
        locale === 'vi'
          ? 'Cách 1: Bật Public + Allow-Embedding trên Superset (VM2)'
          : 'Option 1: Enable Public + Allow-Embedding on Superset (VM2)',
      commands: `# superset/docker/pythonpath_dev/superset_config_docker_light.py
PUBLIC_ROLE_LIKE = "Gamma"
ENABLE_CORS = True
TALISMAN_ENABLED = False
HTTP_HEADERS = {"X-Frame-Options": "ALLOWALL"}
# Sau đó restart: docker compose -f docker-compose.light.yml restart superset`,
    };
  }

  if (surfaceId === 'grafana') {
    return {
      title:
        locale === 'vi'
          ? 'Cách 1: Bật Allow-Embedding & Anonymous Viewer trên Grafana (VM2)'
          : 'Option 1: Enable Allow-Embedding & Anonymous Viewer on Grafana (VM2)',
      commands: `# Thêm vào environment của service grafana trong docker-compose:
GF_SECURITY_ALLOW_EMBEDDING=true
GF_AUTH_ANONYMOUS_ENABLED=true
GF_AUTH_ANONYMOUS_ORG_ROLE=Viewer
# Sau đó áp dụng: docker compose up -d grafana`,
    };
  }

  return null;
}
