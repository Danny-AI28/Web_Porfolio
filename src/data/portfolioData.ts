export type Locale = 'vi' | 'en';

export type PortfolioSection = 'overview' | 'dashboards' | 'evidence';

export type EmbedMode = 'interactive' | 'iframe' | 'evidence';

export type EvidenceStatus = 'collected' | 'missing';

export interface SurfaceCredentials {
  username: string;
  password: string;
  note: Record<Locale, string>;
}

export interface SupersetEmbedConfig {
  domain: string;
  dashboardId: string;
  guestTokenUrl: string;
}

export interface DashboardSurface {
  id: 'marketing' | 'behavior' | 'airflow' | 'grafana' | 'api';
  title: Record<Locale, string>;
  badge: string;
  accentColor: string;
  url: string;
  hostLabel: string;
  vmName: string;
  finopsWindow: string;
  supersetEmbed?: SupersetEmbedConfig;
  credentials?: SurfaceCredentials;
  defaultEvidencePath: string;
  framePolicyNote: Record<Locale, string>;
  goldTables: string[];
  summary: Record<Locale, string>;
}

export interface EvidenceSlot {
  id: string;
  status: EvidenceStatus;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  missingNote?: Record<Locale, string>;
  evidenceFile: string;
}

export interface GoldEndpointSpec {
  id: string;
  method: 'GET';
  path: string;
  goldTable: string;
  dateColumn: string;
  description: Record<Locale, string>;
  samplePayload: {
    table: string;
    count: number;
    limit: number;
    offset: number;
    data: Record<string, string | number>[];
  };
}

export const PORTFOLIO_LINKS = {
  githubRepo: 'https://github.com/Danny-AI28/KING-STUDIO-PROJECT',
  kingReference: 'https://www.king.com/game/',
  apiBaseUrl: 'https://game.malaysiawest.cloudapp.azure.com',
  apiDocsUrl: 'https://game.malaysiawest.cloudapp.azure.com/docs',
  airflowUrl: 'https://85-211-196-207.sslip.io/',
  supersetMarketing: 'https://superset.172.197.177.235.sslip.io/superset/dashboard/p/zGaw9yJwr23/',
  supersetBehavior: 'https://superset.172.197.177.235.sslip.io/superset/dashboard/p/43nB1Vmwo2g/',
  grafanaUrl: 'https://grafana.172.197.177.235.sslip.io/goto/sht628?orgId=1',
} as const;

export const KING_GAMES = [
  'Candy Crush Saga',
  'Candy Crush Soda Saga',
  'Pet Rescue Saga',
  'Farm Heroes Saga',
  'Blossom Blast Saga',
  'Bubble Witch 3 Saga',
  'Diamond Diaries Saga',
  'Candy Crush Jelly Saga',
  'Candy Crush Solitaire',
  'Candy Crush Friends Saga',
];

export const OVERVIEW_CONTENT = {
  context: {
    vi: 'King Studio là studio mobile game đang vận hành 10 tựa game toàn cầu tại 14 quốc gia, với hai luồng dữ liệu rời rạc giữa chi phí quảng cáo (Meta, TikTok, Google Ads) và hành vi người chơi lồng nhau trên Firebase / GA4.',
    en: 'King Studio operates 10 mobile games across 14 countries, needing to unify fragmented ad spend (Meta, TikTok, Google Ads) with nested Firebase/GA4 player telemetry.',
  },
  goals: {
    vi: [
      'Trước 08:00 AM (SLA 08:30 VN), dữ liệu sạch phải sẵn sàng qua FastAPI để các phòng ban phân tích và họp đầu ngày.',
      'Cung cấp sẵn bộ Dashboard trực quan (Superset & Grafana) để Manager theo dõi trực tiếp ngân sách UA, doanh thu và sức khỏe hạ tầng.',
    ],
    en: [
      'Deliver complete, validated data before 08:00 AM (08:30 VN SLA) via FastAPI for morning stakeholder standups.',
      'Provide ready-to-use Superset & Grafana dashboards so managers can track UA spend, revenue, and system health directly.',
    ],
  },
  challenges: {
    vi: [
      'Hiểu sâu nghiệp vụ dữ liệu game & quảng cáo (UA ROAS, D7 Cohort, IAP/Ad reconciliation, nested GA4 events) để thiết kế đúng bài toán.',
      'Làm quen cấu hình từng công cụ (Airflow 3 Asset Scheduling, Redshift Spectrum/CTAS, Superset Embedded SDK, Prometheus/Grafana) và cách phối hợp liền mạch.',
      'Setup và lựa chọn kiến trúc Multi-Cloud (Azure VM FinOps + AWS S3 & Redshift + GCP BigQuery) sao cho ít tốn chi phí nhất nhưng vẫn tối ưu vận hành.',
    ],
    en: [
      'Understanding mobile game & UA domain metrics (ROAS, D7 Cohort, IAP/Ad reconciliation, nested GA4 schemas).',
      'Configuring and integrating Airflow 3 Asset Scheduling, Redshift CTAS, Superset Embedded SDK, and Prometheus/Grafana.',
      'Designing a cost-efficient Multi-Cloud architecture (Azure VM FinOps + AWS S3/Redshift + GCP BigQuery) without sacrificing operational reliability.',
    ],
  },
};

export const MEDALLION_STAGES = [
  {
    id: 'sources',
    tier: 'Sources',
    title: { vi: 'Đa nguồn Sự kiện & Ads', en: 'Multi-Source Ingestion' },
    items: ['GCP BigQuery (GA4 Export)', 'Meta Ads API', 'TikTok Ads API', 'Google Ads API'],
    detail: {
      vi: 'Trích xuất hành vi lồng nhau từ GA4 BigQuery và chi phí chiến dịch từ 3 nền tảng quảng cáo.',
      en: 'Extracts nested GA4 player events from BigQuery and daily ad spend from 3 ad networks.',
    },
  },
  {
    id: 'bronze',
    tier: 'Bronze (S3)',
    title: { vi: 'Raw Data Lake & Watermark', en: 'Raw Parquet Lake & Watermark' },
    items: ['AWS S3 Parquet', 'Redshift Spectrum', 'Append-Only Timestamp', 'Zero-Duplicate Guard'],
    detail: {
      vi: 'Lưu Parquet phân vùng trên AWS S3 bất biến theo timestamp chống ghi đè khi backfill.',
      en: 'Stores partitioned Parquet on AWS S3 with immutable timestamp keys for safe backfills.',
    },
  },
  {
    id: 'silver',
    tier: 'Silver (Redshift)',
    title: { vi: 'Chuẩn hóa & Làm phẳng', en: 'Cleansed & Flattened Silver' },
    items: ['11 Behavior Tables', 'fact_ad_country_daily', 'USD Normalization', 'Data Quality Gates'],
    detail: {
      vi: 'Làm phẳng JSON GA4 thành 11 bảng sự kiện sạch; hợp nhất 3 kênh Ads quy đổi USD và ép kiểu an toàn.',
      en: 'Flattens nested GA4 into 11 event tables; unifies 3 ad channels into USD with safe decimal casting.',
    },
  },
  {
    id: 'gold',
    tier: 'Gold (Marts & Serving)',
    title: { vi: '5 Gold Marts & SLA 08:30 VN', en: '5 Gold Marts & 08:30 SLA' },
    items: ['Airflow 3 Asset Trigger', 'Data Contract Checks', 'FastAPI :8000', 'Superset :8088 & Discord'],
    detail: {
      vi: 'Tự động kích hoạt qua Airflow Asset ngay khi 2 luồng Silver xong; đối soát doanh thu & cảnh báo Discord.',
      en: 'Asset-triggered once both Silver streams complete; runs Data Contracts, SLA checks, and Discord alerts.',
    },
  },
];

export const DASHBOARD_SURFACES: DashboardSurface[] = [
  {
    id: 'marketing',
    title: { vi: 'Superset: Marketing UA', en: 'Superset: Marketing UA' },
    badge: 'Superset :8088',
    accentColor: '#ff6a00',
    url: PORTFOLIO_LINKS.supersetMarketing,
    hostLabel: 'superset.172.197.177.235.sslip.io',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    defaultEvidencePath: '/evidence/superset-marketing.png',
    supersetEmbed: {
      domain: 'https://superset.172.197.177.235.sslip.io',
      dashboardId: '193490e8-bcc9-4b8b-999a-c4916984cae2',
      guestTokenUrl: `${PORTFOLIO_LINKS.apiBaseUrl}/api/v1/superset-guest-token?dashboard_id=193490e8-bcc9-4b8b-999a-c4916984cae2`,
    },
    credentials: {
      username: 'admin',
      password: 'admin',
      note: {
        vi: 'Đã cấu hình nhúng tự động qua Superset Embedded SDK + Guest Token từ FastAPI (:8000). Copy tài khoản nếu cần mở tab mới trực tiếp.',
        en: 'Embedded automatically via Superset Embedded SDK + FastAPI Guest Token (:8000). Copy credentials to open directly in a new tab.',
      },
    },
    framePolicyNote: {
      vi: 'Nhúng trực tiếp qua @superset-ui/embedded-sdk + Guest Token (X-GuestToken) do FastAPI (:8000) cấp — không cần đăng nhập trong iframe.',
      en: 'Embedded via @superset-ui/embedded-sdk + Guest Token (X-GuestToken) minted by FastAPI (:8000) — no iframe login required.',
    },
    goldTables: ['gold.ua_roas_daily', 'gold.cohort_roas_d7', 'gold.cost_monitoring'],
    summary: {
      vi: 'Theo dõi tổng chi phí quảng cáo (Meta, TikTok, Google), Installs, CPI, Ads ROAS, D7 Cohort ROAS và cảnh báo SPIKE/DROP chi phí.',
      en: 'Tracks UA Spend across Meta, TikTok & Google Ads, Installs, CPI, Ads ROAS, D7 Cohort ROAS, and budget SPIKE/DROP anomalies.',
    },
  },
  {
    id: 'behavior',
    title: { vi: 'Superset: Player Behavior', en: 'Superset: Player Behavior' },
    badge: 'Superset :8088',
    accentColor: '#ff6a00',
    url: PORTFOLIO_LINKS.supersetBehavior,
    hostLabel: 'superset.172.197.177.235.sslip.io',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    defaultEvidencePath: '/evidence/superset-behavior.png',
    supersetEmbed: {
      domain: 'https://superset.172.197.177.235.sslip.io',
      dashboardId: '6a4a35d6-b301-4139-aff6-e9026de4e0d1',
      guestTokenUrl: `${PORTFOLIO_LINKS.apiBaseUrl}/api/v1/superset-guest-token?dashboard_id=6a4a35d6-b301-4139-aff6-e9026de4e0d1`,
    },
    credentials: {
      username: 'admin',
      password: 'admin',
      note: {
        vi: 'Đã cấu hình nhúng tự động qua Superset Embedded SDK + Guest Token từ FastAPI (:8000). Copy tài khoản nếu muốn mở tab mới trực tiếp.',
        en: 'Embedded automatically via Superset Embedded SDK + FastAPI Guest Token (:8000). Copy credentials to open directly in a new tab.',
      },
    },
    framePolicyNote: {
      vi: 'Nhúng trực tiếp qua @superset-ui/embedded-sdk + Guest Token (X-GuestToken) do FastAPI (:8000) cấp — không cần đăng nhập trong iframe.',
      en: 'Embedded via @superset-ui/embedded-sdk + Guest Token (X-GuestToken) minted by FastAPI (:8000) — no iframe login required.',
    },
    goldTables: ['gold.user_daily', 'gold.game_revenue_reconciliation_daily'],
    summary: {
      vi: 'Phân tích hành vi người chơi trong game: DAU, Engagement Minutes, phễu 4 bước (Sessions → Engaged → Level Start → Level Won), Win Rate & ARPDAU.',
      en: 'Player product analytics: DAU, Engagement Minutes, 4-step journey funnel (Sessions → Engaged → Level Start → Level Won), Win Rate & ARPDAU.',
    },
  },
  {
    id: 'airflow',
    title: { vi: 'Airflow 3: Orchestration', en: 'Airflow 3: Orchestration' },
    badge: 'Airflow :8080',
    accentColor: '#ff6a00',
    url: PORTFOLIO_LINKS.airflowUrl,
    hostLabel: '85-211-196-207.sslip.io',
    vmName: 'jde-project (VM1)',
    finopsWindow: '05:30 – 11:00 VN',
    defaultEvidencePath: '/evidence/airflow-dags.png',
    credentials: {
      username: 'airflow',
      password: 'airflow',
      note: {
        vi: 'Airflow 3 Web UI dùng tài khoản airflow / airflow. Mở trực tiếp tab mới để thao tác Admin hoặc xem Live Iframe.',
        en: 'Airflow 3 Web UI uses airflow / airflow. Open Direct for Admin actions or view Live Iframe.',
      },
    },
    framePolicyNote: {
      vi: 'Airflow 3 đã bật quyền Public Viewer (chỉ đọc) trên VM1 nên xem trực tiếp được trong iframe khi VM1 bật. Muốn thao tác Admin (trigger/pause), bấm "Mở trực tiếp" để đăng nhập bằng airflow / airflow.',
      en: 'Airflow 3 enables read-only Public Viewer on VM1 for direct iframe viewing while VM1 is active. Click Open Direct to sign in as Admin (airflow / airflow).',
    },
    goldTables: ['customer_behavior_etl', 'ads_fact_daily', 'gold_mart_build (Asset)'],
    summary: {
      vi: 'Cụm Apache Airflow 3 (CeleryExecutor + Redis + Postgres) điều phối 3 DAG theo cơ chế Asset-Triggered Scheduling và kiểm soát SLA 08:30 VN.',
      en: 'Apache Airflow 3 cluster (CeleryExecutor + Redis + Postgres) orchestrating 3 DAGs via Asset-Triggered Scheduling and 08:30 VN SLA gates.',
    },
  },
  {
    id: 'grafana',
    title: { vi: 'Grafana: Infra Monitor', en: 'Grafana: Infra Monitor' },
    badge: 'Grafana :3000',
    accentColor: '#00b67d',
    url: PORTFOLIO_LINKS.grafanaUrl,
    hostLabel: 'grafana.172.197.177.235.sslip.io',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    defaultEvidencePath: '/evidence/grafana-monitor.png',
    framePolicyNote: {
      vi: 'Grafana trên VM2 đã bật Allow-Embedding và Anonymous Viewer (chỉ đọc) — xem trực tiếp trong iframe khi VM2 bật.',
      en: 'Grafana on VM2 has Allow-Embedding and Anonymous Viewer enabled — renders directly inside the iframe while VM2 is running.',
    },
    goldTables: ['Prometheus Metrics', 'Docker Containers', 'Azure VM FinOps'],
    summary: {
      vi: 'Giám sát CPU, RAM, Disk I/O, trạng thái container Airflow 3 / Superset / FastAPI và lịch FinOps tự động bật/tắt 2 Azure VM.',
      en: 'Monitors CPU, RAM, Disk I/O, Docker containers (Airflow 3, Superset, FastAPI), and automated Azure VM FinOps Windows.',
    },
  },
  {
    id: 'api',
    title: { vi: 'FastAPI Swagger & Gold API', en: 'FastAPI Swagger & Gold API' },
    badge: 'FastAPI :8000',
    accentColor: '#462c17',
    url: PORTFOLIO_LINKS.apiDocsUrl,
    hostLabel: 'game.malaysiawest.cloudapp.azure.com',
    vmName: 'jde-project (VM1)',
    finopsWindow: '05:30 – 11:00 VN',
    defaultEvidencePath: '/evidence/fastapi-docs.png',
    framePolicyNote: {
      vi: 'Service data-api chạy trên VM1 và bảo vệ bởi X-API-Key. Hỗ trợ test gọi Live Endpoint trực tiếp hoặc xem Sample Response / Evidence Snapshot.',
      en: 'data-api runs on VM1 and requires X-API-Key. Test live calls directly or inspect Gold Sample Response / Evidence Snapshot.',
    },
    goldTables: [
      '/api/v1/ua-roas',
      '/api/v1/user-daily',
      '/api/v1/cohort-roas',
      '/api/v1/revenue',
      '/api/v1/cost-monitoring',
    ],
    summary: {
      vi: 'REST API truy vấn 5 bảng Gold trên Amazon Redshift qua psycopg2 Connection Pool (SSL), hỗ trợ lọc ngày, tên game và phân trang.',
      en: 'REST API querying 5 Redshift Gold Marts via SSL psycopg2 connection pool with date range, game filter, and pagination.',
    },
  },
];

export const EVIDENCE_SLOTS: EvidenceSlot[] = [
  // === COLLECTED BASELINE PROOFS (from Feedback PDF pages 3-7) ===
  {
    id: 'redshift-gold-silver',
    status: 'collected',
    category: { vi: 'Data Warehouse', en: 'Data Warehouse' },
    title: {
      vi: 'Redshift Query Editor v2 — Gold (5 bảng)',
      en: 'Redshift Query Editor v2 — Gold (5 tables)',
    },
    caption: {
      vi: 'Cấu trúc schema gold với 5 bảng Marts trên Amazon Redshift Serverless.',
      en: 'Gold schema with 5 Marts tables in Amazon Redshift Serverless.',
    },
    evidenceFile: 'redshift-schemas.png',
  },
  {
    id: 'redshift-silver-tables',
    status: 'collected',
    category: { vi: 'Data Warehouse', en: 'Data Warehouse' },
    title: {
      vi: 'Redshift Query Editor v2 — Public & Silver (11 bảng)',
      en: 'Redshift Query Editor v2 — Public & Silver (11 tables)',
    },
    caption: {
      vi: 'Bảng public.flat_events và 10 bảng sự kiện sạch tầng silver trên Redshift.',
      en: 'public.flat_events and 10 cleansed event tables in Redshift silver schema.',
    },
    evidenceFile: 'redshift-silver-tables.png',
  },
  {
    id: 'airflow-dags-list',
    status: 'collected',
    category: { vi: 'Orchestration', en: 'Orchestration' },
    title: {
      vi: 'Airflow 3 Web UI — Danh sách 3 DAGs (85.211.196.207:8080)',
      en: 'Airflow 3 Web UI — 3 DAGs Overview (85.211.196.207:8080)',
    },
    caption: {
      vi: 'Đã chụp danh sách ads_fact_daily, customer_behavior_etl, và gold_mart_build trên Airflow 3.4.0.',
      en: 'Captured ads_fact_daily, customer_behavior_etl, and gold_mart_build DAG list on Airflow 3.4.0.',
    },
    evidenceFile: 'airflow-dags.png',
  },
  {
    id: 'github-actions-workflows',
    status: 'collected',
    category: { vi: 'CI/CD & FinOps', en: 'CI/CD & FinOps' },
    title: {
      vi: 'GitHub Actions — All Workflows (CD + Auto Start/Stop VM1 & VM2)',
      en: 'GitHub Actions — All Workflows (CD + Auto Start/Stop VM1 & VM2)',
    },
    caption: {
      vi: 'Đã chụp 57 workflow runs gồm CD Deploy to Azure VM, VM1 Auto Start/Stop và Auto Start/Stop VM2.',
      en: 'Captured 57 workflow runs including CD Deploy to Azure VM and FinOps VM1/VM2 schedules.',
    },
    evidenceFile: 'github-actions.png',
  },
  {
    id: 'grafana-node-exporter',
    status: 'collected',
    category: { vi: 'Observability (1/3)', en: 'Observability (1/3)' },
    title: {
      vi: 'Grafana Node Exporter Full (CPU, RAM, Disk, Network)',
      en: 'Grafana Node Exporter Full (CPU, RAM, Disk, Network)',
    },
    caption: {
      vi: 'Đã chụp Dashboard Node Exporter giám sát tài nguyên VM jde-project (85.211.196.207:9100).',
      en: 'Captured Node Exporter dashboard monitoring jde-project VM resources.',
    },
    evidenceFile: 'grafana-monitor.png',
  },
  {
    id: 'azure-vm-jde',
    status: 'collected',
    category: { vi: 'Cloud Infra', en: 'Cloud Infra' },
    title: {
      vi: 'Azure Portal — VM jde-project (Standard B2as v2, 2 vCPUs, 8 GiB)',
      en: 'Azure Portal — VM jde-project (Standard B2as v2, 2 vCPUs, 8 GiB)',
    },
    caption: {
      vi: 'Đã chụp cấu hình máy ảo VM1 trên Azure Portal (Ubuntu 24.04, Public IP 85.211.196.207).',
      en: 'Captured VM1 configuration in Azure Portal (Ubuntu 24.04, Public IP 85.211.196.207).',
    },
    evidenceFile: 'azure-vm-jde.png',
  },
  {
    id: 'docker-compose-vms',
    status: 'collected',
    category: { vi: 'Containers · VM1', en: 'Containers · VM1' },
    title: {
      vi: 'SSH VM1 (jde-project) — docker compose ps (Airflow 3 + FastAPI)',
      en: 'SSH VM1 (jde-project) — docker compose ps (Airflow 3 + FastAPI)',
    },
    caption: {
      vi: 'Terminal docker compose ps trên VM1 cho thấy toàn bộ cụm Airflow 3 và data-api đều healthy.',
      en: 'VM1 terminal docker compose ps confirming Airflow 3 and data-api containers are healthy.',
    },
    evidenceFile: 'docker-compose-ps.png',
  },
  {
    id: 'docker-vm2-observability',
    status: 'collected',
    category: { vi: 'Containers · VM2', en: 'Containers · VM2' },
    title: {
      vi: 'SSH VM2 (monitor-project) — Observability (Grafana + Prometheus)',
      en: 'SSH VM2 (monitor-project) — Observability (Grafana + Prometheus)',
    },
    caption: {
      vi: 'Terminal docker compose ps thư mục observability trên VM2 (grafana :3000, prometheus :9090).',
      en: 'VM2 observability docker compose ps showing grafana :3000 and prometheus :9090.',
    },
    evidenceFile: 'docker-vm2-observability.png',
  },
  {
    id: 'docker-vm2-superset',
    status: 'collected',
    category: { vi: 'Containers · VM2', en: 'Containers · VM2' },
    title: {
      vi: 'SSH VM2 (monitor-project) — Superset Stack (:8088)',
      en: 'SSH VM2 (monitor-project) — Superset Stack (:8088)',
    },
    caption: {
      vi: 'Terminal docker compose ps thư mục superset trên VM2 (superset_app, redis, postgres, worker).',
      en: 'VM2 superset docker compose ps showing superset_app, redis, postgres, and workers.',
    },
    evidenceFile: 'docker-vm2-superset.png',
  },
  {
    id: 'superset-marketing-dashboard',
    status: 'collected',
    category: { vi: 'BI Dashboard · Marketing', en: 'BI Dashboard · Marketing' },
    title: {
      vi: 'Apache Superset — Marketing Situation Dashboard (UA & ROAS)',
      en: 'Apache Superset — Marketing Situation Dashboard (UA & ROAS)',
    },
    caption: {
      vi: 'Dashboard theo dõi Total Cost ($41,407.36/ngày), Total Install (10.2k), Blended ROAS (0.2245), Blended CPI ($4.06) và biểu đồ Total Revenue vs Total Cost qua 3 nền tảng Ads & 10 game.',
      en: 'Dashboard tracking Total Cost ($41,407.36/day), Total Install (10.2k), Blended ROAS (0.2245), Blended CPI ($4.06), and Total Revenue vs Total Cost across 3 Ad platforms & 10 games.',
    },
    evidenceFile: 'superset-marketing.png',
  },
  {
    id: 'github-actions-latest',
    status: 'collected',
    category: { vi: 'CI/CD & FinOps · Mới nhất', en: 'CI/CD & FinOps · Latest' },
    title: {
      vi: 'GitHub Actions — 116 Workflow Runs (30/12 · CD #30 & FinOps)',
      en: 'GitHub Actions — 116 Workflow Runs (Dec 30 · CD #30 & FinOps)',
    },
    caption: {
      vi: 'Ảnh chụp mới nhất 30/12 với 116 workflow runs xanh: CD Deploy to Azure VM #30 (48a7bce), VM1 Auto Start/Stop #53–#56 và VM2 Auto Start/Stop #29–#30.',
      en: 'Latest Dec 30 capture with 116 green runs: CD Deploy to Azure VM #30 (48a7bce), VM1 Auto Start/Stop #53–#56, and VM2 Auto Start/Stop #29–#30.',
    },
    evidenceFile: 'github-actions-latest.png',
  },
  {
    id: 'redshift-row-growth-query',
    status: 'collected',
    category: { vi: 'Data Warehouse · Query COUNT(*)', en: 'Data Warehouse · Query COUNT(*)' },
    title: {
      vi: 'Redshift Query — COUNT(*) GROUP BY report_date (gold.ua_roas_daily)',
      en: 'Redshift Query — COUNT(*) GROUP BY report_date (gold.ua_roas_daily)',
    },
    caption: {
      vi: 'Kết quả SELECT report_date, COUNT(*) AS so_dong FROM gold.ua_roas_daily GROUP BY 1 ORDER BY 1: đầy đủ 26 ngày (246 dòng/ngày, 227 ms).',
      en: 'Result of SELECT report_date, COUNT(*) AS so_dong FROM gold.ua_roas_daily GROUP BY 1 ORDER BY 1: 26 days complete (246 rows/day, 227 ms).',
    },
    evidenceFile: 'redshift-row-growth.png',
  },
  {
    id: 'airflow-grid-view-10d',
    status: 'collected',
    category: { vi: 'Orchestration · Grid View', en: 'Orchestration · Grid View' },
    title: {
      vi: 'Airflow 3 Grid View — ads_fact_daily (10 ngày chạy xanh liên tiếp)',
      en: 'Airflow 3 Grid View — ads_fact_daily (10 Consecutive Green Runs)',
    },
    caption: {
      vi: 'Grid View lịch chạy 0 6 * * * từ 16/12–25/12: 0 Failed Tasks, 0 Failed Runs across toàn bộ task extract/transform/load/validate.',
      en: 'Scheduled 0 6 * * * Grid View from Dec 16–25: 0 Failed Tasks, 0 Failed Runs across all ETL & validation tasks.',
    },
    evidenceFile: 'airflow-grid-view.png',
  },
  {
    id: 'discord-sla-alerts',
    status: 'collected',
    category: { vi: 'Alerting · Discord Bot', en: 'Alerting · Discord Bot' },
    title: {
      vi: 'Discord #báo-cáo-project — SLA Gold Mart 06:01 VN & Grafana Alerts',
      en: 'Discord #báo-cáo-project — 06:01 VN SLA Report & Grafana Alerts',
    },
    caption: {
      vi: 'Thông báo tự động SLA trước 08:30 VN: True (Tổng Ads Spend $1,159,978.71, số dòng 5 bảng Gold) và cảnh báo hạ tầng từ Grafana VM1-Alerts.',
      en: 'Automated SLA report before 08:30 VN: True (Ads Spend $1,159,978.71, 5 Gold row counts) alongside Grafana VM1-Alerts.',
    },
    evidenceFile: 'discord-alerts.png',
  },

  // === MISSING PROOFS PER BIG PROJECT 2 SUPER HARD RUBRIC ===
  {
    id: 'missing-cd-and-pr',
    status: 'missing',
    category: { vi: 'Thiếu #1 · Git & CD', en: 'Missing #1 · Git & CD' },
    title: {
      vi: 'Chi tiết CD Run thành công & Pull Request (PR) đã merge',
      en: 'CD Run Detail & Merged Pull Request (PR)',
    },
    caption: {
      vi: 'Mục Normal/Hard/Super Hard yêu cầu ảnh PR đã merge và log CD run chi tiết.',
      en: 'Rubric requires screenshot of a merged PR and detailed CD deployment run.',
    },
    missingNote: {
      vi: 'Cần chụp 1 PR đã merge trên GitHub và trang chi tiết step của workflow CD Deploy to Azure VM.',
      en: 'Capture 1 merged PR and expanded step logs of CD Deploy to Azure VM.',
    },
    evidenceFile: 'missing-cd-pr-merged.png',
  },
  {
    id: 'missing-grafana-3-and-discord',
    status: 'missing',
    category: { vi: 'Thiếu #2 · Grafana (2/3)', en: 'Missing #2 · Grafana (2/3)' },
    title: {
      vi: '2 Dashboard Grafana còn lại (Container / cAdvisor & Pipeline)',
      en: '2 Remaining Grafana Dashboards (Container / cAdvisor & Pipeline)',
    },
    caption: {
      vi: 'Đã có ảnh Node Exporter và Discord Alert; mục Hard/Super Hard yêu cầu thêm 2 dashboard Grafana chuyên sâu.',
      en: 'Node Exporter & Discord Alert are collected; Hard/Super Hard rubric still needs 2 more Grafana dashboards.',
    },
    missingNote: {
      vi: 'Cần chụp thêm dashboard Container/cAdvisor và Pipeline/BigQuery cost trên Grafana.',
      en: 'Capture Container/cAdvisor and Pipeline/BigQuery cost dashboards in Grafana.',
    },
    evidenceFile: 'missing-grafana-discord.png',
  },
  {
    id: 'missing-bi-dashboards-and-lessons',
    status: 'missing',
    category: { vi: 'Thiếu #3 · Super Hard BI & Bài học', en: 'Missing #3 · Super Hard BI & Lessons' },
    title: {
      vi: 'Ảnh từng trang Superset Dashboard + Trang Insight + 5 Bài học rút ra',
      en: 'Superset Dashboard Pages + Insight Page + 5 Lessons Learned',
    },
    caption: {
      vi: 'Mục Super Hard cần ảnh chụp rõ ràng từng trang Dashboard kinh doanh, trang Insight và 5 điều sẽ làm khác nếu làm lại.',
      en: 'Super Hard tier requires screenshots of BI dashboard pages, Insight summary, and 5 lessons learned.',
    },
    missingNote: {
      vi: 'Chụp lại Superset Marketing & Behavior (khi VM2 mở) + tổng hợp trang Insight & 5 bài học rút ra để lưu trữ vĩnh viễn.',
      en: 'Capture Superset Marketing & Behavior pages plus business insight & 5 lessons learned.',
    },
    evidenceFile: 'missing-superset-bi-lessons.png',
  },
];

export const AIRFLOW_PREVIEW_DAGS = [
  {
    dagId: 'customer_behavior_etl',
    schedule: 'Daily 06:00 VN',
    trigger: 'Cron',
    tasks: [
      'extract_ga4_bigquery',
      'load_s3_bronze_watermark',
      'transform_11_silver_tables',
      'dq_behavior_checks',
    ],
    producesAsset: 'redshift://silver/behavior_ready',
    lastRun: 'SUCCESS · 06:42 VN',
  },
  {
    dagId: 'ads_fact_daily',
    schedule: 'Daily 06:15 VN',
    trigger: 'Cron',
    tasks: [
      'extract_meta_ads',
      'extract_tiktok_ads',
      'extract_google_ads',
      'unify_usd_silver_rollup',
    ],
    producesAsset: 'redshift://silver/marketing_ready',
    lastRun: 'SUCCESS · 06:51 VN',
  },
  {
    dagId: 'gold_mart_build',
    schedule: 'Asset-Triggered',
    trigger: 'Both Silver Assets Updated',
    tasks: ['build_5_gold_marts', 'run_data_contracts', 'check_sla_0830_vn', 'notify_discord_webhook'],
    producesAsset: 'redshift://gold/marts_ready',
    lastRun: 'SUCCESS · 07:08 VN (Before 08:30 SLA)',
  },
];

export const MARKETING_PREVIEW_METRICS = {
  kpis: [
    { label: 'Total Ad Spend', value: '$148,920', delta: '+6.4%' },
    { label: 'Total Installs', value: '192,450', delta: '+11.2%' },
    { label: 'Blended CPI', value: '$0.77', delta: '-4.1%' },
    { label: 'D7 Blended ROAS', value: '1.34x', delta: '+0.12x' },
  ],
  byChannel: [
    { channel: 'Meta Ads', spend: 68400, installs: 89200, cpi: 0.77, roas: 1.42, color: '#ff6a00' },
    { channel: 'Google Ads', spend: 47200, installs: 58900, cpi: 0.80, roas: 1.31, color: '#00b67d' },
    { channel: 'TikTok Ads', spend: 33320, installs: 44350, cpi: 0.75, roas: 1.21, color: '#d97706' },
  ],
  costAlerts: [
    { game: 'Candy Crush Saga', platform: 'Meta Ads', spend: '$18,450', avg7d: '$13,200', status: 'SPIKE (+39.8%)' },
    { game: 'Pet Rescue Saga', platform: 'TikTok Ads', spend: '$4,120', avg7d: '$4,280', status: 'NORMAL (-3.7%)' },
    { game: 'Farm Heroes Saga', platform: 'Google Ads', spend: '$3,100', avg7d: '$4,950', status: 'DROP (-37.4%)' },
  ],
};

export const BEHAVIOR_PREVIEW_METRICS = {
  kpis: [
    { label: 'Total DAU', value: '418,200', delta: '+8.5%' },
    { label: 'Total Revenue', value: '$89,430', delta: '+9.1%' },
    { label: 'ARPDAU', value: '$0.214', delta: '+3.2%' },
    { label: 'Overall Win Rate', value: '68.4%', delta: '+1.1%' },
  ],
  funnel: [
    { step: '1. Sessions', count: 692400, pct: 100, color: '#ff6a00' },
    { step: '2. Engaged Sessions', count: 540100, pct: 78, color: '#d97706' },
    { step: '3. Levels Started', count: 471200, pct: 68, color: '#595554' },
    { step: '4. Levels Won', count: 322300, pct: 46.5, color: '#00b67d' },
  ],
  monetization: [
    { country: 'US', dau: '142,800', iapUsd: '$34,900', adUsd: '$12,400', arpdau: '$0.331' },
    { country: 'JP', dau: '68,400', iapUsd: '$14,120', adUsd: '$5,180', arpdau: '$0.282' },
    { country: 'GB', dau: '54,100', iapUsd: '$8,640', adUsd: '$3,910', arpdau: '$0.232' },
    { country: 'VN', dau: '49,600', iapUsd: '$3,410', adUsd: '$4,280', arpdau: '$0.155' },
  ],
};

export const GRAFANA_PREVIEW_METRICS = {
  nodes: [
    { name: 'jde-project (VM1 — Airflow 3 + FastAPI)', schedule: '05:30–11:00 VN', cpu: '42%', ram: '61%', status: 'FINOPS WINDOW' },
    { name: 'monitor-project (VM2 — Superset + Grafana)', schedule: '07:00–23:00 VN', cpu: '28%', ram: '54%', status: 'ONLINE' },
  ],
  containers: [
    { name: 'superset_app (:8088)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'grafana (:3000)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'prometheus (:9090)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'airflow-apiserver (:8080)', state: 'Healthy', uptime: 'SLA < 08:30' },
    { name: 'data-api (:8000)', state: 'Healthy', uptime: '5 Gold Endpoints' },
  ],
};

export const GOLD_ENDPOINTS: GoldEndpointSpec[] = [
  {
    id: 'ua-roas',
    method: 'GET',
    path: '/api/v1/ua-roas',
    goldTable: 'gold.ua_roas_daily',
    dateColumn: 'report_date',
    description: {
      vi: 'Chi phí, lượt hiển thị, clicks, installs, CPI & Ads ROAS theo game, nền tảng và quốc gia.',
      en: 'Daily ad spend, impressions, clicks, installs, CPI, and Ads ROAS by game, platform, and country.',
    },
    samplePayload: {
      table: 'gold.ua_roas_daily',
      count: 2,
      limit: 100,
      offset: 0,
      data: [
        {
          report_date: '2026-12-08',
          game_name: 'Candy Crush Saga',
          platform: 'meta',
          country_code: 'US',
          spend_usd: 12450.5,
          installs: 16200,
          cpi_usd: 0.7685,
          ads_purchase_value_usd: 17810.2,
          ads_roas: 1.4305,
        },
        {
          report_date: '2026-12-08',
          game_name: 'Farm Heroes Saga',
          platform: 'google',
          country_code: 'GB',
          spend_usd: 5420.0,
          installs: 6910,
          cpi_usd: 0.7844,
          ads_purchase_value_usd: 7105.6,
          ads_roas: 1.311,
        },
      ],
    },
  },
  {
    id: 'user-daily',
    method: 'GET',
    path: '/api/v1/user-daily',
    goldTable: 'gold.user_daily',
    dateColumn: 'event_date',
    description: {
      vi: 'Chỉ số người chơi hằng ngày: DAU, New Users, Sessions, Levels Won, Win Rate, IAP/Ad Revenue, ARPDAU.',
      en: 'Daily player telemetry: DAU, New Users, Sessions, Levels Won, Win Rate, IAP/Ad Revenue, and ARPDAU.',
    },
    samplePayload: {
      table: 'gold.user_daily',
      count: 2,
      limit: 100,
      offset: 0,
      data: [
        {
          event_date: '2026-12-08',
          game_name: 'Candy Crush Saga',
          platform: 'ANDROID',
          country_code: 'US',
          dau: 142800,
          sessions: 248900,
          levels_won: 112400,
          win_rate: 0.692,
          total_revenue_usd: 47300.0,
          arpdau_usd: 0.3312,
        },
        {
          event_date: '2026-12-08',
          game_name: 'Pet Rescue Saga',
          platform: 'IOS',
          country_code: 'JP',
          dau: 68400,
          sessions: 115200,
          levels_won: 54100,
          win_rate: 0.671,
          total_revenue_usd: 19300.0,
          arpdau_usd: 0.2822,
        },
      ],
    },
  },
  {
    id: 'cohort-roas',
    method: 'GET',
    path: '/api/v1/cohort-roas',
    goldTable: 'gold.cohort_roas_d7',
    dateColumn: 'install_date',
    description: {
      vi: 'Phân tích tỷ lệ giữ chân và hoàn vốn quảng cáo sau 7 ngày (D7 Cohort Retention & ROAS).',
      en: '7-day cohort retention and return on ad spend analysis from install date.',
    },
    samplePayload: {
      table: 'gold.cohort_roas_d7',
      count: 1,
      limit: 100,
      offset: 0,
      data: [
        {
          install_date: '2026-12-01',
          game_name: 'Candy Crush Saga',
          country_code: 'US',
          cohort_users: 14800,
          d7_retained_users: 4292,
          d7_retention_rate: 0.29,
          d7_revenue_usd: 15120.4,
          d7_roas: 1.34,
        },
      ],
    },
  },
  {
    id: 'revenue',
    method: 'GET',
    path: '/api/v1/revenue',
    goldTable: 'gold.game_revenue_reconciliation_daily',
    dateColumn: 'report_date',
    description: {
      vi: 'Đối soát doanh thu giữa dữ liệu sự kiện in-game (GA4) và báo cáo doanh thu từ mạng quảng cáo.',
      en: 'Daily revenue reconciliation comparing GA4 in-game IAP/Ad revenue with Ad network purchase values.',
    },
    samplePayload: {
      table: 'gold.game_revenue_reconciliation_daily',
      count: 1,
      limit: 100,
      offset: 0,
      data: [
        {
          report_date: '2026-12-08',
          game_name: 'Candy Crush Saga',
          country_code: 'US',
          ads_spend_usd: 12450.5,
          ga4_iap_revenue_usd: 34900.0,
          ga4_ad_revenue_usd: 12400.0,
          ga4_total_revenue_usd: 47300.0,
          blended_roas: 3.799,
        },
      ],
    },
  },
  {
    id: 'cost-monitoring',
    method: 'GET',
    path: '/api/v1/cost-monitoring',
    goldTable: 'gold.cost_monitoring',
    dateColumn: 'report_date',
    description: {
      vi: 'Giám sát biến động chi phí quảng cáo so với trung bình 7 ngày và gắn nhãn SPIKE / DROP / NORMAL.',
      en: 'Monitors ad spend against 7-day rolling average and flags SPIKE / DROP / NORMAL anomalies.',
    },
    samplePayload: {
      table: 'gold.cost_monitoring',
      count: 2,
      limit: 100,
      offset: 0,
      data: [
        {
          report_date: '2026-12-08',
          game_name: 'Candy Crush Saga',
          platform: 'meta',
          spend_usd: 18450.0,
          avg_7d_spend_usd: 13200.0,
          pct_change_vs_avg_7d: 0.3977,
          status: 'SPIKE',
        },
        {
          report_date: '2026-12-08',
          game_name: 'Farm Heroes Saga',
          platform: 'google',
          spend_usd: 3100.0,
          avg_7d_spend_usd: 4950.0,
          pct_change_vs_avg_7d: -0.3737,
          status: 'DROP',
        },
      ],
    },
  },
];
