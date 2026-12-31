import {
  KEY_CHALLENGES_3,
  RUN_HISTORY_27D,
  type Locale,
} from '../data/portfolioData';
import { EvidenceImage } from './EvidenceImage';

interface OperationsProofBandProps {
  locale: Locale;
}

export function OperationsProofBand({ locale }: OperationsProofBandProps) {
  const { days, labelDays, pipelines, incident } = RUN_HISTORY_27D;

  return (
    <>
      {/* 27-day operational reliability matrix */}
      <section
        id="van-hanh"
        className="border-y border-[#e7e1da] bg-[#faf8f5] px-[max(5vw,16px)] py-[clamp(40px,5vw,72px)] text-[#231f20]"
      >
        <div className="mx-auto max-w-[1240px]">
          <h2 className="text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.2] tracking-[-0.015em]">
            {locale === 'vi'
              ? '27 ngày chạy tự động, 2 ngày gặp lỗi và cách mình xử lý'
              : '27 days automated, 2 incidents and how I fixed them'}
          </h2>
          <p className="mt-3 max-w-[66ch] text-[17px] text-[#5e5863]">
            {locale === 'vi'
              ? 'Mỗi ô tương ứng với một ngày từ 03/12 đến 29/12. Ô xanh là chạy trơn tru, ô đỏ là ngày gặp sự cố.'
              : 'Each cell is one daily schedule from Dec 03 to Dec 29. Green means smooth; red highlights an incident day.'}
          </p>

          <div className="mt-8 grid gap-3.5">
            {pipelines.map((pipeline) => {
              const passed = days.length - pipeline.failedDays.length;
              return (
                <div
                  key={pipeline.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 md:grid-cols-[210px_minmax(0,1fr)_92px] md:gap-4"
                >
                  <b className="font-semibold leading-snug">{pipeline.name[locale]}</b>
                  <div
                    role="img"
                    aria-label={
                      locale === 'vi'
                        ? `${pipeline.name.vi}: ${passed} trên ${days.length} ngày thành công`
                        : `${pipeline.name.en}: ${passed} of ${days.length} days succeeded`
                    }
                    className="col-span-2 grid grid-cols-[repeat(27,minmax(0,1fr))] gap-[2px] md:col-span-1 md:gap-1"
                  >
                    {days.map((day) => {
                      const failed = pipeline.failedDays.includes(day);
                      return (
                        <span
                          key={day}
                          title={`${day}/12 — ${
                            failed
                              ? locale === 'vi'
                                ? 'Lỗi đã xử lý'
                                : 'Recovered incident'
                              : locale === 'vi'
                                ? 'Thành công'
                                : 'Succeeded'
                          }`}
                          className={`block h-6 rounded-[4px] md:h-[34px] ${
                            failed ? 'bg-[#c81e3a]' : 'bg-[#15803d]'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <em className="col-start-2 row-start-1 text-right text-lg font-extrabold not-italic md:col-auto md:row-auto md:text-xl">
                    {passed}/{days.length}
                  </em>
                </div>
              );
            })}

            {/* Date markers */}
            <div className="hidden grid-cols-[210px_minmax(0,1fr)_92px] items-center gap-4 md:grid">
              <span />
              <div
                aria-hidden="true"
                className="grid grid-cols-[repeat(27,minmax(0,1fr))] gap-1 text-center text-xs text-[#5e5863]"
              >
                {days.map((day) => (
                  <span key={day} className="whitespace-nowrap">
                    {labelDays.includes(day) ? `${day}/12` : ''}
                  </span>
                ))}
              </div>
              <span />
            </div>
          </div>

          <p className="mt-7 max-w-[72ch] text-[15px] leading-relaxed text-[#231f20]">
            <b className="font-extrabold text-[#c81e3a]">{incident.prefix[locale]} </b>
            {incident.detail[locale]}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <figure className="m-0 flex flex-col justify-between rounded-2xl border border-[#e7e1da] bg-white p-3">
              <EvidenceImage
                src="/evidence/grafana-monitor.png"
                alt={
                  locale === 'vi'
                    ? 'Grafana Node Exporter giám sát VM jde-project: CPU Busy 38.5%, RAM 37.5% trên 8 GiB, Root FS 27.1%'
                    : 'Grafana Node Exporter monitoring jde-project VM: 38.5% CPU, 37.5% of 8 GiB RAM, 27.1% Root FS'
                }
                className="w-full rounded-xl border border-[#e7e1da] object-cover"
              />
              <figcaption className="mt-3 px-1">
                <strong className="block text-sm font-extrabold text-[#231f20]">
                  {locale === 'vi'
                    ? 'Cách mình theo dõi máy chủ qua Grafana + Prometheus'
                    : 'How I monitor servers with Grafana + Prometheus'}
                </strong>
                <p className="mt-1 text-xs leading-relaxed text-[#5e5863]">
                  {locale === 'vi'
                    ? 'Mình gắn Node Exporter lên VM để đo CPU (38,5%), tải hệ thống (50,5%), RAM (37,5% / 8 GiB) và ổ đĩa (27,1% / 28 GiB). Các khoảng trống đứt đoạn trên biểu đồ theo ngày chính là lúc hệ thống tự tắt VM ngoài giờ làm việc để tiết kiệm chi phí.'
                    : 'I attached Node Exporter to measure CPU (38.5%), Sys Load (50.5%), RAM (37.5% / 8 GiB), and disk (27.1% / 28 GiB). Gaps between daily chart blocks show FinOps auto-stopping the VM outside working hours.'}
                </p>
              </figcaption>
            </figure>

            <figure className="m-0 flex flex-col justify-between rounded-2xl border border-[#e7e1da] bg-white p-3">
              <EvidenceImage
                src="/evidence/discord-alerts.png"
                alt={
                  locale === 'vi'
                    ? 'Thông báo Discord SLA Gold Mart Ready và cảnh báo hạ tầng Grafana'
                    : 'Discord SLA notifications for Gold Mart Ready and Grafana infrastructure alerts'
                }
                className="w-full rounded-xl border border-[#e7e1da] object-cover"
              />
              <figcaption className="mt-3 px-1">
                <strong className="block text-sm font-extrabold text-[#231f20]">
                  {locale === 'vi'
                    ? 'Nhận báo cáo & cảnh báo tự động qua Discord'
                    : 'Automated SLA reports & infra alerts via Discord'}
                </strong>
                <p className="mt-1 text-xs leading-relaxed text-[#5e5863]">
                  {locale === 'vi'
                    ? 'Mỗi sáng khi bảng Gold chạy xong, hệ thống tự gửi tin nhắn chốt số về Discord. Nếu máy chủ quá tải (RAM > 85%) hoặc luồng dữ liệu lỗi, Grafana cũng báo ngay vào đây để mình vào xử lý kịp.'
                    : 'Every morning after Gold tables finish, Airflow posts an SLA summary to Discord. If RAM exceeds 85% or a task fails, Grafana alerts appear here right away.'}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Three key engineering challenges & multi-cloud diagram */}
      <section
        id="kho-khan"
        className="bg-white px-[max(5vw,16px)] py-[clamp(40px,5vw,72px)] text-[#231f20]"
      >
        <div className="mx-auto max-w-[1240px]">
          <h2 className="text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.2] tracking-[-0.015em]">
            {locale === 'vi'
              ? 'Ba điểm khó nhất khi làm dự án và cách mình giải quyết'
              : 'Three toughest challenges & how I solved them'}
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-[clamp(24px,4vw,52px)]">
            {KEY_CHALLENGES_3.map((item) => (
              <div
                key={item.title.en}
                className="rounded-2xl border border-[#e7e1da] bg-[#faf8f5] p-5"
              >
                <h3 className="text-lg font-extrabold leading-snug text-[#231f20]">
                  {item.title[locale]}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5e5863]">
                  {item.body[locale]}
                </p>
              </div>
            ))}
          </div>

          <figure className="mt-10 overflow-hidden rounded-2xl border border-[#e7e1da] bg-[#faf8f5] p-3">
            <img
              src="/images/Gemini_Generated_Image_1rcsmt1rcsmt1rcs.png"
              alt={
                locale === 'vi'
                  ? 'Kiến trúc tổng thể Multi-Cloud Medallion từ BigQuery và Ads APIs qua Airflow, S3, Redshift đến FastAPI và Superset'
                  : 'Multi-Cloud Medallion Architecture connecting BigQuery and Ads APIs through Airflow, S3, Redshift, FastAPI, and Superset'
              }
              className="w-full rounded-xl border border-[#e7e1da]"
            />
            <figcaption className="mt-2.5 px-1 text-xs text-[#5e5863]">
              {locale === 'vi'
                ? 'Kiến trúc Multi-Cloud Medallion: GCP BigQuery + Azure VM1 (Airflow/FastAPI) + AWS S3 & Redshift + Azure VM2 (Superset/Grafana).'
                : 'Multi-Cloud Medallion Blueprint: GCP BigQuery + Azure VM1 (Airflow/FastAPI) + AWS S3 & Redshift + Azure VM2 (Superset/Grafana).'}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
