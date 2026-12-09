import type { DashboardSurface, Locale } from '../data/portfolioData';

export interface Vm2EmbedGuide {
  title: string;
  commands: string;
}

export function toStaticEvidenceUrl(expectedFile: string): string {
  return `/${expectedFile.replace(/^public\//, '')}`;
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

  if (surfaceId === 'airflow') {
    return {
      title:
        locale === 'vi'
          ? 'Lưu ý nhúng Airflow 3 trên VM1'
          : 'Airflow 3 Embed Note (VM1)',
      commands: `# Airflow 3 dùng cookie SameSite=Lax trên HTTP nên trình duyệt chặn đăng nhập trong iframe cross-origin.
# Để nhúng iframe trực tiếp, cần HTTPS + reverse proxy cùng domain hoặc dùng tab "Mở trực tiếp".`,
    };
  }

  return null;
}
