export type Locale = 'vi' | 'en';

export type EmbedMode = 'interactive' | 'iframe';

export interface DashboardSurface {
  id: 'marketing' | 'behavior' | 'grafana' | 'api';
  title: Record<Locale, string>;
  badge: string;
  accentColor: string;
  url: string;
  hostLabel: string;
  vmName: string;
  finopsWindow: string;
  framePolicyNote: Record<Locale, string>;
  goldTables: string[];
  summary: Record<Locale, string>;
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
  githubProfile: 'https://github.com/Danny-AI28',
  kingReference: 'https://www.king.com/game/',
  apiBaseUrl: 'http://85.211.196.207:8000',
  apiDocsUrl: 'http://85.211.196.207:8000/docs',
  supersetMarketing: 'http://172.197.177.235:8088/superset/dashboard/p/zGaw9yJwr23/',
  supersetBehavior: 'http://172.197.177.235:8088/superset/dashboard/p/43nB1Vmwo2g/',
  grafanaUrl: 'http://172.197.177.235:3000/goto/sht628?orgId=1',
} as const;

export const AUTHOR_PROFILE = {
  fullName: 'Nguyen Doan Hai Duong',
  handle: 'Danny-AI28',
  role: {
    vi: 'Data Analyst & Data Platform Builder',
    en: 'Data Analyst & Data Platform Builder',
  },
  phone: '0862743869',
  email: 'duongnguyen282.work@gmail.com',
  avatarUrl: '/images/avatar-duong.png',
  githubUrl: 'https://github.com/Danny-AI28',
  summary: {
    vi: 'Data Analyst với nền tảng Khoa học Bảo hiểm (UEH) và đang theo học Thạc sĩ Khoa học Dữ liệu (ĐH KHTN - ĐHQG TP.HCM). Tập trung xây dựng ELT/ETL pipeline chuẩn hóa dữ liệu đa nguồn lên Data Warehouse và trực quan hóa BI giúp đội ngũ vận hành ra quyết định nhanh.',
    en: 'Data Analyst with an Actuarial Science foundation (UEH) and pursuing an M.Sc. in Data Science (VNUHCM - University of Science). Focused on building reliable multi-source ELT/ETL pipelines, Medallion warehouses, and actionable BI dashboards.',
  },
  experience: [
    {
      company: 'Nha Be Garment Corporation',
      role: 'Data Analyst',
      period: 'Jun 2026 – Present',
      highlights: {
        vi: [
          'Xây dựng báo cáo chất lượng tuần/tháng/quý (DHU, Defect rate, RFT) phục vụ họp giữa nhà máy, khách hàng và trung tâm chất lượng.',
          'Chuẩn hóa dữ liệu lỗi & bộ mã lỗi; phối hợp cùng QA và IT xây ứng dụng kiểm tra chất lượng thân thiện trên mobile.',
          'Triển khai đào tạo nhân sự QA sử dụng app, xây dựng pipeline đưa dữ liệu vào Data Warehouse và thiết kế dashboard theo dõi liên nhà máy.',
        ],
        en: [
          'Produced weekly, monthly, and quarterly quality reports (DHU, Defect rate, RFT) for factories, customers, and the quality center.',
          'Standardized defect taxonomy and partnered with QA & IT to roll out a mobile-friendly inspection app and train QA staff.',
          'Built a data pipeline into a Data Warehouse and quality dashboards to track defect trends across factories.',
        ],
      },
    },
    {
      company: 'Mekong Sai Gon (MSI)',
      role: 'Data Analyst',
      period: 'Mar 2026 – Jun 2026',
      highlights: {
        vi: [
          'Chuẩn hóa dữ liệu giữa Kinh doanh, Kho vận, Thu mua và Sản xuất để giảm sai lệch báo cáo.',
          'Xây dựng báo cáo vận hành theo dõi tồn kho, vòng quay hàng, số ngày phủ kho và chi phí logistics.',
          'Phối hợp Tài chính, Chuỗi cung ứng và Sales dự báo nhu cầu và lập kế hoạch tồn kho.',
        ],
        en: [
          'Standardized data across Sales, Warehouse, Purchasing, and Production to eliminate reporting discrepancies.',
          'Built operational dashboards tracking inventory, turnover, stock coverage days, and logistics costs.',
          'Partnered with Finance, Supply Chain, and Sales on demand forecasting and inventory planning.',
        ],
      },
    },
    {
      company: 'J&T Express Vietnam',
      role: 'Data Operations Intern',
      period: 'Aug 2025 – Dec 2025',
      highlights: {
        vi: [
          'Xử lý và đối soát tập dữ liệu vận hành lớn trên Excel và chia sẻ báo cáo cho các chi nhánh.',
          'Tự động hóa báo cáo bằng Power Query và Power BI trên hơn 100K+ dòng dữ liệu.',
          'Xây dựng báo cáo KPI bằng Pivot Tables và các hàm Excel nâng cao.',
        ],
        en: [
          'Processed and validated large operational datasets in Excel and distributed branch reports.',
          'Automated reporting with Power Query and Power BI across 100K+ rows of operational data.',
          'Built KPI tracking reports using Pivot Tables and advanced Excel formulas.',
        ],
      },
    },
  ],
  education: [
    {
      school: 'VNUHCM – University of Science',
      detail: 'Master of Data Science',
      period: 'Oct 2026 – Present',
      note: {
        vi: 'Mục tiêu: Theo đuổi bậc Tiến sĩ (PhD) ngành Data Science & AI phục vụ giảng dạy và nghiên cứu.',
        en: 'Goal: Pursue a PhD in Data Science & AI for teaching and research.',
      },
    },
    {
      school: 'University of Economics Ho Chi Minh City (UEH)',
      detail: 'Major: Actuarial Science · GPA: 3.28 / 4.0',
      period: '2022 – Apr 2026',
      note: {
        vi: 'IELTS: 6.0 · Lean Six Sigma: Yellow Belt',
        en: 'IELTS: 6.0 · Lean Six Sigma: Yellow Belt',
      },
    },
  ],
  achievements: [
    {
      title: 'A Prize — UEH Young Researcher Award 2025',
      detail: 'The allure of the unknown: understanding the drivers behind blind box decisions.',
    },
    {
      title: 'B Prize — UEH Young Researcher Award 2025',
      detail: 'Investigating optimal safe haven assets using wavelet-based analysis.',
    },
    {
      title: 'Runner-up — Economics Student Debate Competition (UEH Debate 2023)',
      detail: 'Competitive parliamentary economics debating.',
    },
  ],
  skills: {
    Languages: ['SQL', 'Python', 'Bash'],
    Databases: ['PostgreSQL', 'Google BigQuery', 'AWS Redshift'],
    'Data Engineering': ['ELT/ETL Pipelines', 'Apache Airflow 3', 'Docker', 'AWS S3', 'GCP VM', 'Azure VM', 'FastAPI'],
    'BI & Visualization': ['Apache Superset', 'Grafana', 'Power BI', 'Looker Studio', 'Excel (Power Query)'],
  },
  otherProjects: [
    {
      name: 'Top 100 US-UK Artists – YouTube ELT Pipeline',
      stack: 'Python · YouTube Data API v3 · Google BigQuery · GCP VM · Crontab',
      summary: {
        vi: 'Pipeline ELT tự động thu thập kênh, video, bình luận top 100 nghệ sĩ US-UK vào BigQuery Raw/Curated layer, chạy hàng ngày qua Bash + Crontab.',
        en: 'Automated Python ELT pipeline collecting channel, video, and comment data for top 100 US-UK artists into BigQuery Raw/Curated layers on GCP VM.',
      },
    },
    {
      name: 'Logistics Operations Analysis',
      stack: 'SQL · Python · BigQuery · Power BI · RFM / Cohort / Funnel',
      summary: {
        vi: 'Phân tích 100K+ bản ghi doanh thu, chênh lệch tỷ giá, chi phí vận chuyển và hành vi khách hàng theo mô hình RFM, Cohort & Funnel.',
        en: 'Analyzed 100K+ revenue and shipping records with SQL/Python/BigQuery and modeled customer retention via RFM, Cohort, and Funnel analysis.',
      },
    },
  ],
};

export const KING_GAMES = [
  'Candy Crush Saga',
  'Candy Crush Soda Saga',
  'Pet Rescue Saga',
  'Farm Heroes Saga',
  'Blossom Blast Saga',
  'Bubble Witch 3 Saga',
  'Diamond Diaries Saga',
  'Candy Crush Jelly Saga',
  'Pyramid Solitaire Saga',
  'Candy Crush Friends Saga',
];

export const MEDALLION_STAGES = [
  {
    id: 'sources',
    tier: 'Sources',
    color: '#4bc1ef',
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
    color: '#edb23f',
    title: { vi: 'Raw Data Lake & Watermark', en: 'Raw Parquet Lake & Watermark' },
    items: ['AWS S3 Parquet', 'Redshift Spectrum', 'Watermark State', 'Zero-Duplicate Guard'],
    detail: {
      vi: 'Lưu Parquet phân vùng trên AWS S3, quản lý watermark chống nạp trùng khi chạy lại/backfill.',
      en: 'Stores partitioned Parquet on AWS S3 with watermark tracking for idempotent backfills.',
    },
  },
  {
    id: 'silver',
    tier: 'Silver (Redshift)',
    color: '#fa4092',
    title: { vi: 'Chuẩn hóa & Làm phẳng', en: 'Cleansed & Flattened Silver' },
    items: ['11 Behavior Tables', 'fact_ad_country_daily', 'USD Currency Normalization', 'Data Quality Gates'],
    detail: {
      vi: 'Làm phẳng JSON GA4 thành 11 bảng sự kiện sạch; hợp nhất 3 kênh Ads quy đổi USD và ép kiểu an toàn.',
      en: 'Flattens nested GA4 into 11 event tables; unifies 3 ad channels into USD with safe decimal casting.',
    },
  },
  {
    id: 'gold',
    tier: 'Gold (Marts & Serving)',
    color: '#00b67d',
    title: { vi: '5 Gold Marts & SLA 08:30 VN', en: '5 Gold Marts & 08:30 SLA' },
    items: ['Airflow 3 Asset Trigger', 'Data Contract Checks', 'FastAPI :8000', 'Superset :8088 & Discord Alerts'],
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
    hostLabel: '172.197.177.235:8088',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    framePolicyNote: {
      vi: 'Server Superset đang cấu hình X-Frame-Options: SAMEORIGIN & yêu cầu đăng nhập. Dùng Interactive Preview để xem ngay biểu đồ chuẩn schema thật hoặc bấm "Mở tab mới" để đăng nhập trực tiếp.',
      en: 'Superset currently sends X-Frame-Options: SAMEORIGIN and requires login. Use Interactive Preview for live-schema charts or click Open in New Tab to sign in directly.',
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
    accentColor: '#fa4092',
    url: PORTFOLIO_LINKS.supersetBehavior,
    hostLabel: '172.197.177.235:8088',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    framePolicyNote: {
      vi: 'Server Superset đang cấu hình X-Frame-Options: SAMEORIGIN & yêu cầu đăng nhập. Interactive Preview tái hiện đầy đủ KPI DAU, ARPDAU, Funnel 4 bước và cơ cấu doanh thu IAP/Ad.',
      en: 'Superset sends X-Frame-Options: SAMEORIGIN and requires login. Interactive Preview renders DAU, ARPDAU, the 4-step player funnel, and IAP vs Ad revenue.',
    },
    goldTables: ['gold.user_daily', 'gold.game_revenue_reconciliation_daily'],
    summary: {
      vi: 'Phân tích hành vi người chơi trong game: DAU, Engagement Minutes, phễu 4 bước (Sessions → Engaged → Level Start → Level Won), Win Rate & ARPDAU.',
      en: 'Player product analytics: DAU, Engagement Minutes, 4-step journey funnel (Sessions → Engaged → Level Start → Level Won), Win Rate & ARPDAU.',
    },
  },
  {
    id: 'grafana',
    title: { vi: 'Grafana: Infra Monitor', en: 'Grafana: Infra Monitor' },
    badge: 'Grafana :3000',
    accentColor: '#00b67d',
    url: PORTFOLIO_LINKS.grafanaUrl,
    hostLabel: '172.197.177.235:3000',
    vmName: 'monitor-project (VM2)',
    finopsWindow: '07:00 – 23:00 VN',
    framePolicyNote: {
      vi: 'Grafana hiện trả header X-Frame-Options: deny. Bạn có thể chuyển sang Live Iframe (nếu bật GF_SECURITY_ALLOW_EMBEDDING=true) hoặc xem telemetry mô phỏng bên dưới.',
      en: 'Grafana currently sends X-Frame-Options: deny. Switch to Live Iframe once GF_SECURITY_ALLOW_EMBEDDING=true is enabled, or inspect the telemetry preview.',
    },
    goldTables: ['Prometheus Metrics', 'Docker Containers', 'Azure VM FinOps'],
    summary: {
      vi: 'Giám sát CPU, RAM, Disk I/O, trạng thái container Airflow 3 / Superset / FastAPI và lịch FinOps tự động bật/tắt 2 Azure VM.',
      en: 'Monitors CPU, RAM, Disk I/O, Docker containers (Airflow 3, Superset, FastAPI), and automated Azure VM FinOps uptime windows.',
    },
  },
  {
    id: 'api',
    title: { vi: 'FastAPI Swagger & Gold API', en: 'FastAPI Swagger & Gold API' },
    badge: 'FastAPI :8000',
    accentColor: '#6d1233',
    url: PORTFOLIO_LINKS.apiDocsUrl,
    hostLabel: '85.211.196.207:8000',
    vmName: 'jde-project (VM1)',
    finopsWindow: '05:30 – 11:00 VN',
    framePolicyNote: {
      vi: 'Service data-api chạy trên VM1 (bật tự động 05:30–11:00 VN theo lịch FinOps) và bảo vệ bởi X-API-Key. Hỗ trợ thử gọi Live Endpoint khi nhập API Key hoặc xem Sample Schema ngay.',
      en: 'data-api runs on VM1 (active 05:30–11:00 VN via FinOps schedule) and requires X-API-Key. Test live calls with an optional API key or inspect Gold sample schemas.',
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
    { channel: 'TikTok Ads', spend: 33320, installs: 44350, cpi: 0.75, roas: 1.21, color: '#fa4092' },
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
    { step: '2. Engaged Sessions', count: 540100, pct: 78, color: '#edb23f' },
    { step: '3. Levels Started', count: 471200, pct: 68, color: '#fa4092' },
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
    { name: 'jde-project (VM1 — Airflow 3 + FastAPI)', schedule: '05:30–11:00 VN', cpu: '42%', ram: '61%', status: 'FINOPS SLEEP WINDOW' },
    { name: 'monitor-project (VM2 — Superset + Grafana)', schedule: '07:00–23:00 VN', cpu: '28%', ram: '54%', status: 'ONLINE' },
  ],
  containers: [
    { name: 'superset_app (:8088)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'grafana (:3000)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'prometheus (:9090)', state: 'Healthy', uptime: '9h 24m' },
    { name: 'airflow-scheduler + worker', state: 'Scheduled 05:30 VN', uptime: 'SLA < 08:30' },
    { name: 'data-api (:8000)', state: 'Scheduled 05:30 VN', uptime: '5 Gold Endpoints' },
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
