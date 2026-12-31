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
        <h1 className="max-w-[21em] text-[clamp(32px,4vw,50px)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#231f20]">
          {locale === 'vi'
            ? 'Số liệu quảng cáo và người chơi của 10 game, sẵn sàng trước 06:07 mỗi sáng'
            : 'Ad spend and player telemetry across 10 games, ready before 06:07 AM daily'}
        </h1>

        <p className="mt-3 max-w-[66ch] text-[17px] leading-relaxed text-[#5e5863]">
          {locale === 'vi'
            ? 'King Studio có 10 game ở 14 quốc gia. Chi phí quảng cáo nằm ở Meta, TikTok và Google, còn hành vi người chơi nằm ở GA4. Dự án xây dựng Data Warehouse và Dashboard gom hai nguồn về một chỗ để đội marketing có số trước giờ họp 08:30.'
            : 'King Studio operates 10 titles across 14 countries, split between Meta/TikTok/Google ad spend and GA4 player telemetry. This platform unifies both streams into one Data Warehouse and live BI dashboards before the 08:30 AM standup.'}
        </p>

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
            {locale === 'vi' ? 'Xem dữ liệu chạy thế nào' : 'See how data flows'}
          </a>
        </div>

        <ul
          aria-label={locale === 'vi' ? '10 tựa game King Studio trong hệ thống' : '10 tracked King Studio titles'}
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
