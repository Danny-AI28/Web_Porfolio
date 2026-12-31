import { KING_GAMES, type Locale } from '../data/portfolioData';

interface OverviewSectionProps {
  locale: Locale;
}

export function OverviewSection({ locale }: OverviewSectionProps) {
  return (
    <section
      id="tong-the"
      className="bg-white px-[max(5vw,16px)] pb-10 pt-[clamp(40px,5vw,72px)] text-[#231f20]"
    >
      <div className="mx-auto max-w-[1240px]">
        <h1 className="max-w-[23em] text-[clamp(30px,3.8vw,48px)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#231f20]">
          {locale === 'vi'
            ? 'Theo dõi hiệu quả quảng cáo và hành vi người chơi của 10 game trên cùng một Dashboard'
            : 'Track ad performance and player behavior for 10 games on one unified Dashboard'}
        </h1>

        <div className="mt-4 max-w-[68ch] space-y-3 text-[16px] leading-relaxed text-[#5e5863] sm:text-[17px]">
          {locale === 'vi' ? (
            <>
              <p>
                King Studio hiện đang vận hành 10 tựa game tại 14 quốc gia. Trước đây, để đánh giá
                hiệu quả của từng chiến dịch quảng cáo, team Marketing phải tổng hợp chi phí từ
                Meta, TikTok, Google Ads và đối chiếu với dữ liệu hành vi người chơi trên GA4.
              </p>
              <p>
                Để giảm bớt công việc tổng hợp dữ liệu thủ công mỗi ngày, mình đã xây dựng hệ thống
                Data Warehouse và tự động hóa việc cập nhật dữ liệu lên Dashboard.
              </p>
              <p className="font-semibold text-[#231f20]">
                Hiện tại, toàn bộ số liệu được cập nhật trước 6h07 mỗi sáng, giúp team Marketing có
                đủ thời gian phân tích và chuẩn bị cho cuộc họp lúc 8h30.
              </p>
            </>
          ) : (
            <>
              <p>
                King Studio currently operates 10 mobile titles across 14 countries. Previously, to
                evaluate campaign ROI, the Marketing team had to manually combine ad spend from
                Meta, TikTok, and Google Ads against GA4 player telemetry.
              </p>
              <p>
                To eliminate daily manual spreadsheet work, I built an automated Data Warehouse and
                connected it directly to interactive BI dashboards.
              </p>
              <p className="font-semibold text-[#231f20]">
                Now, all numbers refresh automatically before 6:07 AM every morning, giving
                stakeholders plenty of time to review metrics before their 8:30 AM standup.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#dashboard"
            className="inline-flex min-h-[46px] items-center rounded-[10px] bg-[#231f20] px-5 font-semibold text-white transition-colors hover:bg-[#3a343b]"
          >
            {locale === 'vi' ? 'Xem dashboard' : 'Explore dashboards'}
          </a>
          <a
            href="#luong"
            className="inline-flex min-h-[46px] items-center rounded-[10px] border border-[#e7e1da] bg-[#faf8f5] px-5 font-semibold text-[#231f20] transition-colors hover:border-[#231f20]"
          >
            {locale === 'vi' ? 'Xem luồng dữ liệu chạy ra sao' : 'See how the pipeline works'}
          </a>
        </div>

        <ul
          aria-label={
            locale === 'vi' ? '10 tựa game King Studio trong hệ thống' : '10 tracked King Studio titles'
          }
          className="mt-8 flex flex-wrap gap-2 border-t border-[#e7e1da] pt-5"
        >
          {KING_GAMES.map((game) => (
            <li
              key={game}
              className="rounded-lg border border-[#e7e1da] bg-[#faf8f5] px-2.5 py-1 text-xs font-semibold text-[#5e5863]"
            >
              {game}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
