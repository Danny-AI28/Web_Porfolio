import { Database } from 'lucide-react';
import { MEDALLION_STAGES, type Locale } from '../data/portfolioData';

interface MedallionSectionProps {
  locale: Locale;
}

export function MedallionSection({ locale }: MedallionSectionProps) {
  return (
    <section id="architecture" className="mx-auto mt-10 max-w-6xl space-y-5 px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#462c17] sm:text-3xl">
            {locale === 'vi'
              ? 'Kiến trúc Multi-Cloud Medallion'
              : 'Multi-Cloud Medallion Architecture'}
          </h2>
          <p className="text-sm text-[#595554]">
            {locale === 'vi'
              ? 'Tách lớp Compute trên Azure VM, Data Lake trên AWS S3 và Data Warehouse trên AWS Redshift.'
              : 'Compute decoupled on Azure VMs, Data Lake on AWS S3, and Medallion DW on AWS Redshift.'}
          </p>
        </div>
        <span className="rounded-full border-2 border-[#462c17] bg-[#f5d346] px-3 py-1 text-xs font-extrabold text-[#462c17]">
          Airflow 3 Asset-Triggered
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {MEDALLION_STAGES.map((stage, idx) => (
          <div key={stage.id} className="king-card flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full border-2 border-[#462c17] px-3 py-0.5 text-xs font-extrabold text-[#462c17]"
                  style={{ backgroundColor: stage.color }}
                >
                  0{idx + 1} · {stage.tier}
                </span>
                <Database className="h-4 w-4 text-[#462c17]" />
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-[#462c17]">
                {stage.title[locale]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#595554]">
                {stage.detail[locale]}
              </p>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-[#462c17]/15 pt-3 text-xs font-semibold text-[#462c17]">
              {stage.items.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff6a00]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="king-card overflow-hidden p-4">
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#462c17]">
          <span>
            {locale === 'vi'
              ? 'Sơ đồ hệ thống thực tế từ repo (images/king-studio-architecture.png)'
              : 'Repository Architecture Diagram (images/king-studio-architecture.png)'}
          </span>
          <span className="font-mono text-[#595554]">
            Azure VM1/VM2 · AWS S3/Redshift · GCP BigQuery
          </span>
        </div>
        <img
          src="/images/king-studio-architecture.png"
          alt="King Studio Multi-Cloud Data Platform Architecture"
          className="w-full rounded-2xl border border-[#462c17]/20 object-contain"
        />
      </div>
    </section>
  );
}
