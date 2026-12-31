import { useRef, useState, type KeyboardEvent } from 'react';
import { PIPELINE_FLOW_STEPS, type Locale } from '../data/portfolioData';
import { EvidenceImage } from './EvidenceImage';

interface PipelineFlowBandProps {
  locale: Locale;
}

export function PipelineFlowBand({ locale }: PipelineFlowBandProps) {
  // Default to step 1 ("06:00 Lấy dữ liệu" / Airflow) matching the narrative entry point.
  const [selectedIndex, setSelectedIndex] = useState(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStep = PIPELINE_FLOW_STEPS[selectedIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = PIPELINE_FLOW_STEPS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="luong"
      className="border-y border-[#e7e1da] bg-[#faf8f5] px-[max(5vw,16px)] py-[clamp(40px,5vw,72px)] text-[#231f20]"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#231f20]">
          {locale === 'vi'
            ? 'Một buổi sáng dữ liệu chạy như thế nào?'
            : 'How the morning pipeline runs step by step'}
        </h2>
        <p className="mt-3 max-w-[66ch] text-[17px] text-[#5e5863]">
          {locale === 'vi'
            ? 'Bấm vào từng bước bên dưới để xem mình lấy dữ liệu từ đâu, xử lý ra sao và đưa lên báo cáo thế nào.'
            : 'Click any step below to see where data comes from, how it is cleaned, and how reports get delivered.'}
        </p>

        {/* 6-step timeline tablist */}
        <div
          role="tablist"
          aria-label={locale === 'vi' ? 'Các bước của luồng dữ liệu' : 'Pipeline timeline steps'}
          className="relative mt-8 grid grid-cols-1 md:grid-cols-6"
        >
          {/* Connecting line (desktop horizontal / mobile vertical) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[78px] top-5 bottom-9 w-0.5 bg-[#e7e1da] md:left-[8.33%] md:right-[8.33%] md:top-[47px] md:bottom-auto md:h-0.5 md:w-auto"
          />

          {PIPELINE_FLOW_STEPS.map((step, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={step.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`step-tab-${step.id}`}
                aria-selected={isSelected}
                aria-controls="pipeline-step-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="relative grid cursor-pointer grid-cols-[58px_28px_minmax(0,1fr)] items-center gap-x-2 py-2 text-left md:block md:px-2 md:pb-6 md:pt-0 md:text-center focus-visible:rounded-xl"
              >
                <time
                  className={`row-span-2 block h-[30px] text-[15px] font-extrabold leading-[30px] md:row-auto md:text-[17px] ${
                    isSelected ? 'text-[#c2410c]' : 'text-[#5e5863]'
                  }`}
                >
                  {step.time[locale]}
                </time>
                <span
                  aria-hidden="true"
                  className={`relative z-10 row-span-2 mx-auto block h-[22px] w-[22px] rounded-full border-4 transition-colors md:row-auto md:mb-3.5 md:mt-2 ${
                    isSelected
                      ? 'border-[#c2410c] bg-[#e05219] shadow-[0_0_0_5px_#fff4ee]'
                      : 'border-[#5e5863] bg-white'
                  }`}
                />
                <strong
                  className={`block text-[17px] font-extrabold leading-[1.3] md:text-[18px] ${
                    isSelected ? 'text-[#231f20]' : 'text-[#231f20]/85'
                  }`}
                >
                  {step.label[locale]}
                </strong>
                <small className="col-start-3 block text-sm font-normal text-[#5e5863] md:col-auto">
                  {step.place[locale]}
                </small>

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[1px] left-1/2 z-10 hidden -translate-x-1/2 border-x-[12px] border-b-[12px] border-x-transparent border-b-white md:block"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active step detail panel */}
        <div
          id="pipeline-step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${activeStep.id}`}
          aria-live="polite"
          className="mt-4 grid min-h-[380px] grid-cols-1 items-center gap-6 rounded-2xl border border-[#e7e1da] bg-white p-[clamp(20px,3vw,36px)] shadow-xs md:mt-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[clamp(24px,4vw,52px)]"
        >
          <div>
            <h3 className="text-xl font-extrabold leading-snug text-[#231f20]">
              {activeStep.heading[locale]}
            </h3>

            <dl className="mt-5 grid grid-cols-[68px_minmax(0,1fr)] gap-x-3 gap-y-3 text-[15px]">
              <dt className="font-extrabold text-[#c2410c]">
                {locale === 'vi' ? 'Vào' : 'Input'}
              </dt>
              <dd className="m-0 text-[#231f20]">{activeStep.input[locale]}</dd>

              <dt className="font-extrabold text-[#c2410c]">
                {locale === 'vi' ? 'Xử lý' : 'Process'}
              </dt>
              <dd className="m-0 text-[#231f20]">{activeStep.process[locale]}</dd>

              <dt className="font-extrabold text-[#c2410c]">
                {locale === 'vi' ? 'Ra' : 'Output'}
              </dt>
              <dd className="m-0 text-[#231f20]">{activeStep.output[locale]}</dd>
            </dl>

            <p className="mt-5 text-[15px] text-[#5e5863]">
              {locale === 'vi' ? 'Công cụ: ' : 'Tools: '}
              {activeStep.tools[locale]}
            </p>
          </div>

          <div>
            {activeStep.visual.kind === 'list' && (
              <ul className="m-0 grid list-none p-0">
                {activeStep.visual.items.map((item) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-1 gap-1 border-b border-[#e7e1da] py-3 last:border-b-0 sm:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] sm:gap-4"
                  >
                    <b className="break-words font-extrabold text-[#231f20]">{item.title}</b>
                    <span className="text-[#5e5863]">{item.desc[locale]}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeStep.visual.kind === 'image' && (
              <figure className="m-0">
                <EvidenceImage
                  src={activeStep.visual.src}
                  alt={activeStep.visual.alt[locale]}
                  className="w-full rounded-xl border border-[#e7e1da] object-cover"
                />
                <figcaption className="mt-2.5 text-sm text-[#5e5863]">
                  {activeStep.visual.caption[locale]}
                </figcaption>
              </figure>
            )}

            {activeStep.visual.kind === 'code' && (
              <div className="grid gap-3">
                <p className="text-sm font-semibold text-[#231f20]">
                  {activeStep.visual.beforeTitle[locale]}
                </p>
                <pre className="m-0 overflow-x-auto rounded-xl border border-[#e7e1da] bg-[#faf8f5] p-4 font-mono text-xs leading-relaxed text-[#231f20] sm:text-sm">
                  {activeStep.visual.beforeCode}
                </pre>
                <p className="text-sm font-semibold text-[#231f20]">
                  {activeStep.visual.afterTitle[locale]}
                </p>
                <pre className="m-0 overflow-x-auto rounded-xl border border-[#e7e1da] bg-[#faf8f5] p-4 font-mono text-xs leading-relaxed text-[#231f20] sm:text-sm">
                  {activeStep.visual.afterCode}
                </pre>
                <p className="text-xs text-[#5e5863]">{activeStep.visual.caption[locale]}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
