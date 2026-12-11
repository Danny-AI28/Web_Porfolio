import type { Locale } from './portfolioData';

export interface DagFunctionDoc {
  signature: string;
  lines: string;
  io?: string;
  flow: string[];
  why?: string;
}

export interface DagModuleDoc {
  pageNumber: number;
  id: string;
  group: 'Common' | 'Behavior' | 'Marketing' | 'Gold';
  title: string;
  filePath: string;
  summary: Record<Locale, string>;
  functions: DagFunctionDoc[];
}

export const ETL_CALL_GRAPH_NODES = [
  {
    dag: '[DAG 1] customer_behavior_etl',
    schedule: '06:00 VN',
    steps: ['extract.py', 'Load_bronze.py (S3 Append-only)', 'Load_silver.py (Redshift Silver + DQ)'],
    emits: 'BEHAVIOR_SILVER_ASSET',
  },
  {
    dag: '[DAG 2] ads_fact_daily',
    schedule: '06:00 VN (Lookback 3d)',
    steps: ['extract_meta / tiktok / gg', 'transform.py', 'Load.py (S3 + Redshift + DQ)'],
    emits: 'ADS_SILVER_ASSET',
  },
  {
    dag: '[DAG 3] gold_mart_build',
    schedule: 'Asset-Triggered (Đủ 2 Asset)',
    steps: ['mart_builder.py (5 Gold SQL + Data Contract + SLA 08:30 VN)', 'alerts.py (Discord)'],
    emits: 'GOLD_MART_ASSET',
  },
];

export const DAG_MODULES: DagModuleDoc[] = [
  {
    pageNumber: 1,
    id: 'alerts',
    group: 'Common',
    title: 'Common & Observability',
    filePath: 'dags/common/alerts.py',
    summary: {
      vi: 'Nạp động cấu hình Webhook, gửi cảnh báo Discord an toàn không làm sập task chính và format callback lỗi từ Airflow.',
      en: 'Reloads webhook config dynamically, sends non-blocking Discord alerts, and formats Airflow failure callbacks.',
    },
    functions: [
      {
        signature: '_reload_env() -> None',
        lines: 'L12-L15',
        io: 'None → None',
        flow: [
          'Kiểm tra .env ở BASE_DIR và /opt/airflow/.env; gọi load_dotenv(override=True).',
        ],
        why: 'CeleryExecutor chạy worker lâu dài; override=True giúp nhận DISCORD_WEBHOOK_URL mới mà không cần restart container.',
      },
      {
        signature: 'send_discord_alert(content: str) -> bool',
        lines: 'L18-L33',
        io: 'content: str → bool',
        flow: [
          'Gọi _reload_env() và đọc DISCORD_WEBHOOK_URL.',
          'Nếu thiếu webhook: log info và trả False (không làm crash môi trường dev).',
          'POST {"content": content[:1900]} với timeout=15 và bọc try/except.',
        ],
        why: 'Discord giới hạn 2000 ký tự nên cắt ở 1900; lỗi mạng bên thứ 3 không biến Gold Mart thành công thành FAILED.',
      },
      {
        signature: 'on_failure_discord_alert(context: dict) -> None',
        lines: 'L36-L52',
        io: 'Airflow context → None',
        flow: [
          'Trích xuất task_instance, dag_id, task_id, run_id an toàn bằng getattr().',
          'Cắt 600 ký tự đầu của exception, format Markdown và gọi send_discord_alert().',
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    id: 'etl_behavior',
    group: 'Behavior',
    title: 'DAG 1 Orchestrator',
    filePath: 'dags/etl_behavior.py',
    summary: {
      vi: 'Điều phối toàn bộ luồng hành vi người chơi GA4 từ BigQuery → S3 Bronze → Redshift Silver + Data Quality và phát BEHAVIOR_SILVER_ASSET.',
      en: 'Orchestrates GA4 player behavior from BigQuery to S3 Bronze, Redshift Silver + DQ, and emits BEHAVIOR_SILVER_ASSET.',
    },
    functions: [
      {
        signature: 'resolve_run_date(params=None, **context) -> dict',
        lines: 'L80-L101',
        io: 'params, context → {run_date, full_refresh, skip_extract}',
        flow: [
          'Nếu truyền params["run_date"]: strip và validate định dạng %Y%m%d.',
          'Nếu scheduled: lấy context["ds_nodash"]; nếu trigger tay rỗng: tính ngày hôm qua theo TZ_VN.',
        ],
        why: 'Một DAG phục vụ cả 3 kịch bản: chạy lịch hằng ngày, backfill ngày cụ thể, hoặc full_refresh + skip_extract.',
      },
      {
        signature: 'extract_ga4_events(run_cfg: dict) -> dict',
        lines: 'L103-L112',
        flow: ['Nếu skip_extract=True thì bỏ qua BigQuery; ngược lại gọi extract_all(DATA_DIR, run_date).'],
      },
      {
        signature: 'load_ga4_to_bronze(extract_result: dict) -> dict',
        lines: 'L114-L123',
        flow: ['Đẩy file Parquet thô lên S3 theo chuẩn Append-Only qua load_all_to_s3_bronze().'],
      },
      {
        signature: 'load_ga4_to_silver(bronze_result: dict) -> dict',
        lines: 'L125-L134',
        flow: ['Gọi load_all_to_redshift_silver() để làm phẳng và tách 10 bảng sự kiện ngay cả khi skip_extract=True.'],
      },
      {
        signature: 'validate_behavior_silver(silver_result: dict) -> dict',
        lines: 'L136-L141',
        flow: ['Gọi validate_silver(); gắn @task(outlets=[BEHAVIOR_SILVER_ASSET]).'],
        why: 'Nếu Data Quality ném ValueError, Airflow chặn luôn việc phát Asset để bảo vệ tầng Gold.',
      },
    ],
  },
  {
    pageNumber: 3,
    id: 'behavior_extract',
    group: 'Behavior',
    title: 'Behavior Extract (BigQuery)',
    filePath: 'dags/customer_behavior/extract.py',
    summary: {
      vi: 'Dò Service Account đa môi trường, truy vấn BigQuery qua Storage Read API (fallback REST) và ghi Parquet atomic.',
      en: 'Resolves GCP credentials across local/Docker, queries BigQuery via Storage Read API with REST fallback, and writes atomic Parquet.',
    },
    functions: [
      {
        signature: '_resolve_google_credentials() -> str',
        lines: 'L10-L31',
        io: 'None → absolute path',
        flow: [
          'Kiểm tra đường dẫn tuyệt đối; nếu chưa hợp lệ tự dò qua BASE_DIR, BASE_DIR/config, /opt/airflow, /opt/airflow/config.',
          'Gán lại đường dẫn chuẩn hóa vào biến môi trường cho Google BigQuery SDK.',
        ],
        why: 'Khắc phục lỗi chạy ngon ở local nhưng deploy lên Docker container lại sai đường dẫn credentials.',
      },
      {
        signature: 'extract_all(out_dir: str, run_date: str, overwrite: bool = False) -> list[str]',
        lines: 'L32-L70',
        io: 'out_dir, run_date, overwrite → list[str]',
        flow: [
          'Validate run_date khớp regex \\d{8} chống SQL injection tên bảng events_intraday_{run_date}.',
          'Nếu file đã tồn tại và overwrite=False -> return ngay (tiết kiệm chi phí query BigQuery).',
          'Ưu tiên Storage Read API (to_arrow); fallback REST API nếu thiếu quyền.',
          'Ghi file .tmp nén SNAPPY rồi os.replace() (Atomic Write).',
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    id: 'load_bronze',
    group: 'Behavior',
    title: 'Behavior Bronze (S3)',
    filePath: 'dags/customer_behavior/Load_bronze.py',
    summary: {
      vi: 'Lưu trữ Data Lake tầng Bronze bất biến (Append-Only) theo timestamp và dọn file local vào archive.',
      en: 'Maintains an immutable Append-Only S3 Bronze Data Lake with timestamp suffixes and local archiving.',
    },
    functions: [
      {
        signature: 'load_all_to_s3_bronze(in_dir: str, run_date: str)',
        lines: 'L10-L68',
        io: 'in_dir, run_date → uploaded filenames',
        flow: [
          'Khởi tạo boto3 S3 client và tìm file khớp *{run_date}*.parquet.',
          'Gắn hậu tố timestamp: {name}_{run_timestamp}{ext} -> upload lên s3://{bucket}/bronze-behavior/.',
          'Dùng shutil.move chuyển file local vào in_dir/archive/.',
        ],
        why: 'Tầng Bronze bất biến (Append-Only): chạy backfill lại không bao giờ ghi đè mất dấu vết audit.',
      },
    ],
  },
  {
    pageNumber: 5,
    id: 'load_silver',
    group: 'Behavior',
    title: 'Behavior Silver & DQ',
    filePath: 'dags/customer_behavior/Load_silver.py',
    summary: {
      vi: 'Đồng bộ bản Parquet mới nhất vào Redshift, thực thi CTAS swap không downtime và chạy 4 lớp Data Quality.',
      en: 'Syncs latest S3 Parquet into Redshift, performs zero-downtime CTAS swaps, and runs 4 Data Quality gates.',
    },
    functions: [
      {
        signature: 'reload_env / _validate_run_date / connect_redshift / _copy_auth_clause',
        lines: 'L33-L66',
        flow: ['Nạp .env, validate \\d{8}, kết nối Redshift và ưu tiên IAM_ROLE khi chạy COPY FROM S3.'],
      },
      {
        signature: '_atomic_ctas_swap(cursor, schema: str, table: str, select_sql: str) -> None',
        lines: 'L83-L95',
        flow: [
          'Tạo bảng tạm {table}__staging với DISTKEY(user_pseudo_id) SORTKEY(event_date).',
          'DROP bảng cũ, RENAME staging -> bảng chính và tự động GRANT SELECT lại cho superset_user / API user.',
        ],
        why: 'Tránh downtime cho BI và tự khôi phục quyền GRANT SELECT vốn bị Redshift xóa khi DROP TABLE.',
      },
      {
        signature: 'sync_bronze_events_from_s3(conn, run_date: str, full_refresh: bool = False) -> None',
        lines: 'L98-L134',
        flow: [
          'Tạo bảng spectrum_db.bronze_events dùng kiểu SUPER lưu JSON lồng nhau của GA4.',
          'Dùng Latest-Rank Resolver (int(timestamp), LastModified) chọn duy nhất 1 key mới nhất mỗi ngày.',
          'DELETE ngày cũ rồi COPY ... FORMAT AS PARQUET SERIALIZETOJSON.',
        ],
      },
      {
        signature: '_apply_silver_sql(...) & load_all_to_redshift_silver(...)',
        lines: 'L137-L194',
        flow: [
          'Chế độ Full Refresh dùng CTAS swap; chế độ hằng ngày chạy Incremental DELETE-INSERT cho 11 bảng SQL.',
          'Abort ngay nếu Incremental mà Bronze có 0 dòng (tránh xóa nhầm Silver).',
        ],
      },
      {
        signature: 'validate_silver(silver_result: dict) -> dict',
        lines: 'L197-L235',
        flow: [
          '4 chốt chặn DQ: Zero-row guard; Primary key NULL check; chống nhân bản/hụt >10% (flat_rows vs bronze_rows); tổng 10 bảng silver.* > 0.',
        ],
      },
    ],
  },
  {
    pageNumber: 6,
    id: 'etl_marketing',
    group: 'Marketing',
    title: 'DAG 2 Orchestrator',
    filePath: 'dags/etl_marketing.py',
    summary: {
      vi: 'Kéo song song 3 mạng quảng cáo (Meta, TikTok, Google Ads) với cửa sổ lookback 3 ngày, chuẩn hóa và phát ADS_SILVER_ASSET.',
      en: 'Extracts Meta, TikTok, and Google Ads in parallel with a 3-day lookback window, transforms, and emits ADS_SILVER_ASSET.',
    },
    functions: [
      {
        signature: '_reload_env / _working_dir / _require_any_env / _save_raw_parquet',
        lines: 'L28-L86',
        flow: [
          'Kiểm tra đủ nhóm token trước khi gọi API ngoài; ghi Parquet qua .tmp -> os.replace() atomic.',
        ],
      },
      {
        signature: 'resolve_date_range(params=None, **context) -> dict',
        lines: 'L125-L150',
        flow: ['Tính cửa sổ [start_date, end_date] với lookback mặc định 3 ngày để cập nhật chuyển đổi về muộn.'],
      },
      {
        signature: 'extract_meta / extract_tiktok / extract_google',
        lines: 'L152-L235',
        flow: [
          'Chạy 3 nhánh extract song song; ghi warning nếu chỉ lỗi một phần account, chỉ raise khi DataFrame rỗng toàn bộ.',
        ],
      },
      {
        signature: 'transform_ads_data / load_ads_to_redshift / validate_ads_silver',
        lines: 'L237-L287',
        flow: [
          'Gộp 3 kênh qua run_transform() -> nạp S3 + Redshift qua load_to_s3_and_redshift() -> validate_ads() phát ADS_SILVER_ASSET.',
        ],
      },
    ],
  },
  {
    pageNumber: 7,
    id: 'extract_meta',
    group: 'Marketing',
    title: 'Meta Ads Extractor',
    filePath: 'dags/marketing/extract_meta.py',
    summary: {
      vi: 'Gọi Meta Graph API có Session pooling, Exponential Backoff cho mã lỗi rate-limit, và O(1) action map.',
      en: 'Calls Meta Graph API with Session pooling, exponential backoff on rate limits, and O(1) action mapping.',
    },
    functions: [
      {
        signature: 'meta_get(url: str, params=None, max_retry: int = 3) -> dict',
        lines: 'L41-L70',
        flow: [
          'Dùng requests.Session() giữ TCP/TLS; backoff min(60, 10 * 2 ** attempt).',
          'Chỉ retry lỗi mạng / HTTP 429 / 5xx hoặc Meta code {4, 17, 32, 613}; lỗi token sai fail ngay.',
        ],
      },
      {
        signature: 'lay_meta_accounts() & _to_action_map(items)',
        lines: 'L73-L93',
        flow: [
          'Duyệt paging.next với params=None từ trang 2; biến mảng actions thành dict để tra cứu O(1).',
        ],
      },
      {
        signature: 'lay_meta(start, end, accounts=None, return_failed=False)',
        lines: 'L96-L163',
        flow: [
          'Lấy insights level="ad", time_increment=1, breakdowns="country" cô lập lỗi theo từng ad account.',
        ],
      },
    ],
  },
  {
    pageNumber: 8,
    id: 'extract_tiktok',
    group: 'Marketing',
    title: 'TikTok Ads Extractor',
    filePath: 'dags/marketing/extract_tiktok.py',
    summary: {
      vi: 'Xử lý đặc thù JSON code != 0 của TikTok API, batch 100 advertiser lấy tiền tệ và chia chunk 7 ngày.',
      en: 'Handles TikTok HTTP-200 JSON error codes, batches currency lookups by 100, and chunks date ranges by 7 days.',
    },
    functions: [
      {
        signature: 'tiktok_get(path: str, params=None, max_retry: int = 3) -> dict',
        lines: 'L42-L70',
        flow: ['Retry cả khi HTTP 200 nhưng JSON code thuộc RETRY_CODES {40100, 50000, 50001, 50002}.'],
      },
      {
        signature: 'lay_advertisers() & lay_currency(advertiser_ids)',
        lines: 'L73-L95',
        flow: ['Lấy danh sách advertiser và chia batch 100 ID/lần gọi /advertiser/info/ để lấy currency & timezone.'],
      },
      {
        signature: 'num / date_chunks / lay_tiktok_advertiser / lay_tiktok',
        lines: 'L98-L179',
        flow: [
          'Ép kiểu phòng thủ None/""/"-"; cắt date_chunks(7 ngày); chuẩn hóa adgroup_id -> adset_id, conversion -> installs.',
        ],
      },
    ],
  },
  {
    pageNumber: 9,
    id: 'extract_gg',
    group: 'Marketing',
    title: 'Google Ads Extractor',
    filePath: 'dags/marketing/extract_gg.py',
    summary: {
      vi: 'Tự động refresh OAuth2 token trước 60s, fallback MCC customer_client và đổi costMicros sang tiền thực.',
      en: 'Caches and auto-refreshes OAuth2 tokens, falls back to MCC customer_client, and converts costMicros.',
    },
    functions: [
      {
        signature: 'google_token() & _google_request(...)',
        lines: 'L51-L112',
        flow: [
          'Cache access_token và auto-refresh trước khi hết hạn 60s; gặp HTTP 401 reset cache để xin lại token.',
          'Đọc header Retry-After tối đa 60s khi gặp 429/5xx.',
        ],
      },
      {
        signature: 'lay_accounts() & _lay_geo_map_safe(accounts)',
        lines: 'L122-L187',
        flow: [
          'Thử listAccessibleCustomers, fallback query customer_client dưới MCC_ID.',
          'Dò từ điển geo_target_constant qua các account khỏe mạnh nếu accounts[0] lỗi.',
        ],
      },
      {
        signature: 'lay_google_account(...) & lay_google(...)',
        lines: 'L197-L250',
        flow: ['Chạy GAQL searchStream, chia costMicros / 1_000_000, ánh xạ country ISO và trả DataFrame GOOGLE_COLUMNS.'],
      },
    ],
  },
  {
    pageNumber: 10,
    id: 'marketing_transform',
    group: 'Marketing',
    title: 'Marketing Transformer',
    filePath: 'dags/marketing/transform.py',
    summary: {
      vi: 'Làm sạch chuỗi ID, quy đổi tỷ giá USD động, kiểm soát schema Arrow cứng và cách ly bản ghi lỗi (Quarantine Pattern).',
      en: 'Cleans string IDs, applies dynamic USD FX rates, enforces strict Arrow schemas, and quarantines bad records.',
    },
    functions: [
      {
        signature: '_load_fx_rates / _clean_string_series / _write_parquet_atomic',
        lines: 'L65-L103',
        flow: [
          'Đọc tỷ giá USD (hỗ trợ FX_RATES_JSON); xóa hậu tố .0 ở ID và quy giá trị giả rỗng về pd.NA.',
          'Ghi Parquet theo ARROW_SCHEMA cứng kể cả khi DataFrame rỗng.',
        ],
      },
      {
        signature: 'read_raw(platform) & _normalize_and_cast(df)',
        lines: 'L106-L184',
        flow: [
          'Cắt tiền tố act_ của Meta; chặn NULL ở khóa chính; ép kiểu & tính spend_usd, purchase_value_usd.',
          'Cắt độ dài chuỗi theo VARCHAR_LIMITS của Redshift DDL để tránh lỗi COPY.',
        ],
      },
      {
        signature: '_dedup_and_validate(...) & run_transform(...)',
        lines: 'L187-L269',
        flow: [
          'Sort mergesort theo extracted_at rồi drop_duplicates(KEY_COLS, keep="last").',
          'Quarantine các dòng clicks > impressions ra file riêng; fail job nếu tỷ lệ lỗi > 1%.',
        ],
      },
    ],
  },
  {
    pageNumber: 11,
    id: 'marketing_load',
    group: 'Marketing',
    title: 'Marketing Loader & DQ',
    filePath: 'dags/marketing/Load.py',
    summary: {
      vi: 'Tối ưu 1-shot COPY từ S3 staging vào Redshift, upsert idempotent, chạy rollup và đối soát tài chính +-0.05 USD.',
      en: 'Optimizes Redshift ingestion with 1-shot S3 staging COPY, idempotent upsert, rollups, and +-0.05 USD reconciliation.',
    },
    functions: [
      {
        signature: '_copy_auth_clause / _ensure_tables / _upload_df_parquet_s3 / _archive_raw_to_s3',
        lines: 'L58-L112',
        flow: [
          'Ưu tiên IAM_ROLE để không lộ Access Key trong log STL_QUERYTEXT; bảo đảm DDL qua table.sql.',
          'Lưu raw gốc lên S3 bronze-ads/ để đối chiếu.',
        ],
      },
      {
        signature: 'load_to_s3_and_redshift(...) -> dict',
        lines: 'L115-L219',
        flow: [
          'Ghi Hive partition platform={p}/report_date={d}/ lên S3 Data Lake.',
          'Đẩy 1 file _staging/{uuid}/data.parquet để Redshift chạy duy nhất 1 lệnh COPY vào TEMP TABLE -> DELETE + INSERT.',
          'Chạy rollups.sql dựng fact_adset_daily & fact_campaign_daily; dọn rác _staging trong finally.',
        ],
      },
      {
        signature: 'validate_ads(load_res: dict) -> dict',
        lines: 'L222-L307',
        flow: [
          '5 chốt chặn DQ: đủ 3 platform, không giá trị âm, không trùng khóa chính 7 cột, khớp tổng spend (+-0.05 USD), và 2 bảng rollup > 0 dòng.',
        ],
      },
    ],
  },
  {
    pageNumber: 12,
    id: 'etl_gold_mart',
    group: 'Gold',
    title: 'DAG 3 Orchestrator (Asset)',
    filePath: 'dags/etl_gold_mart.py',
    summary: {
      vi: 'Tự động kích hoạt khi cả BEHAVIOR_SILVER_ASSET và ADS_SILVER_ASSET hoàn tất; dựng 5 bảng Gold và báo cáo Discord.',
      en: 'Triggered automatically when both BEHAVIOR_SILVER_ASSET and ADS_SILVER_ASSET complete; builds 5 Gold Marts and alerts Discord.',
    },
    functions: [
      {
        signature: 'resolve_gold_window(params=None) -> dict',
        lines: 'L78-L96',
        flow: ['Nhận start_date/end_date từ UI hoặc gọi resolve_silver_date_bounds() tự căn chỉnh biên ngày 2 nguồn.'],
      },
      {
        signature: 'build_ua_roas_daily / build_user_daily / build_cohort_roas_d7 / build_cost_monitoring',
        lines: 'L98-L117',
        flow: ['Chạy song song 4 nhánh Gold SQL độc lập trên Redshift.'],
      },
      {
        signature: 'build_revenue_reconciliation(ua_res, user_res)',
        lines: 'L119-L129',
        flow: ['Đợi ua_roas_daily và user_daily xong rồi đối soát doanh thu Ads vs GA4 vào game_revenue_reconciliation_daily.'],
      },
      {
        signature: 'check_gold_data_contract & notify_pipeline_status',
        lines: 'L131-L153',
        flow: ['Hội tụ kiểm tra Data Contract + SLA 08:30 VN -> bắn báo cáo tổng hợp qua Discord và phát GOLD_MART_ASSET.'],
      },
    ],
  },
  {
    pageNumber: 13,
    id: 'mart_builder',
    group: 'Gold',
    title: 'Gold Mart Builder & Contract',
    filePath: 'dags/gold/mart_builder.py',
    summary: {
      vi: 'Thực thi SQL Gold theo single transaction, đối soát chéo Silver-Gold và gác cổng SLA 08:30 sáng giờ Việt Nam.',
      en: 'Executes Gold SQL in single transactions, reconciles Silver-to-Gold spend, and enforces the 08:30 AM VN SLA.',
    },
    functions: [
      {
        signature: 'resolve_silver_date_bounds() -> tuple[str, str]',
        lines: 'L45-L64',
        flow: ['Truy vấn LEAST(MIN) và GREATEST(MAX) giữa ads.fact_ad_country_daily và public.flat_events.'],
      },
      {
        signature: 'run_gold_sql(sql_filename, target_table, start_date, end_date) -> dict',
        lines: 'L67-L100',
        flow: ['Thay {{ start_date }} / {{ end_date }}, chạy trong 1 transaction duy nhất và đếm tổng dòng bảng đích.'],
      },
      {
        signature: 'check_data_contract(start_date: str, end_date: str, enforce_sla: bool = False) -> dict',
        lines: 'L103-L185',
        flow: [
          'Kiểm tra giờ Asia/Ho_Chi_Minh so với mốc 08:30:00 (cảnh báo hoặc fail nếu enforce_sla=True).',
          'Xác nhận đủ 5 bảng Gold > 0 dòng; đối soát tổng spend_usd Silver vs Gold (sai lệch <= 0.05).',
          'Thu thập số lượng SPIKE/DROP và DAU/Revenue mới nhất đóng gói gửi Discord.',
        ],
      },
    ],
  },
];
