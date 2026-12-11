import { useMemo, useState } from 'react';
import { Code2, GitMerge, Search, Sparkles } from 'lucide-react';
import { DAG_MODULES, ETL_CALL_GRAPH_NODES } from '../data/dagFunctionLib';
import type { Locale } from '../data/portfolioData';
import { filterModulesByQuery } from '../domain/dagLibrary';
import { paginateItems } from '../domain/pagination';
import { NumberPagination } from './NumberPagination';

interface PipelineLibrarySectionProps {
  locale: Locale;
}

export function PipelineLibrarySection({ locale }: PipelineLibrarySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredModules = useMemo(
    () => filterModulesByQuery(DAG_MODULES, searchQuery),
    [searchQuery],
  );
  const pagination = useMemo(
    () => paginateItems(filteredModules, currentPage, 1),
    [filteredModules, currentPage],
  );
  const activeModule = pagination.items[0];

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
      {/* ETL Call Graph Overview */}
      <div className="king-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00b67d]/30 bg-[#00b67d]/10 px-3 py-0.5 text-xs font-bold text-[#00835a]">
              <GitMerge className="h-3.5 w-3.5" />
              Asset-Driven Orchestration · 06:00 VN → SLA 08:30 VN
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#462c17]">
              {locale === 'vi'
                ? 'Những tâm đắc khi viết Pipeline (dag_function_lib)'
                : 'Pipeline Engineering Library (dag_function_lib)'}
            </h1>
          </div>
          <span className="rounded-full border border-[#462c17]/20 bg-[#fffaeb] px-3 py-1 font-mono text-xs font-bold text-[#462c17]">
            13 Python Modules in dags/
          </span>
        </div>

        {/* Visual 3-DAG Call Graph */}
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {ETL_CALL_GRAPH_NODES.map((node) => (
            <div
              key={node.dag}
              className="rounded-xl border border-[#462c17]/15 bg-[#f7f4ef] p-3.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-[#462c17]">{node.dag}</span>
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#ff6a00]">
                  {node.schedule}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#595554]">
                {node.steps.map((step, idx) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    <span className="rounded bg-white px-2 py-0.5 border border-[#462c17]/10">
                      {step}
                    </span>
                    {idx < node.steps.length - 1 && <span>→</span>}
                  </span>
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] font-bold text-[#00835a]">
                Emits: {node.emits}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Paginated Engineering Code Library Frame */}
      <div className="king-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#462c17]/15 bg-[#fffaeb] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#ff6a00]" />
            <span className="font-display text-base font-bold text-[#462c17]">
              {activeModule
                ? `${locale === 'vi' ? 'Trang' : 'Page'} ${pagination.currentPage} / ${pagination.totalPages} — ${activeModule.filePath}`
                : locale === 'vi'
                  ? 'Không tìm thấy module phù hợp'
                  : 'No matching module found'}
            </span>
          </div>

          <label className="flex w-full items-center gap-2 rounded-full border border-[#462c17]/25 bg-white px-3.5 py-1.5 text-xs sm:w-72">
            <Search className="h-3.5 w-3.5 text-[#595554]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={
                locale === 'vi'
                  ? 'Tìm nhanh hàm def hoặc module...'
                  : 'Filter by def name or module...'
              }
              className="w-full bg-transparent text-xs text-[#462c17] outline-none"
            />
          </label>
        </div>

        {/* Numbered 1..13 Bar inside Frame */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#462c17]/10 bg-[#f7f4ef] px-5 py-2.5">
          <NumberPagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setCurrentPage}
            ariaLabel="DAG module pagination"
          />
          {activeModule && (
            <span className="rounded-full border border-[#462c17]/20 bg-white px-3 py-0.5 text-xs font-bold text-[#462c17]">
              {activeModule.group} · {activeModule.title}
            </span>
          )}
        </div>

        {/* Module Functions Body */}
        {activeModule ? (
          <div className="space-y-4 p-5 sm:p-6">
            <p className="rounded-xl border border-[#462c17]/15 bg-[#fffcf9] px-4 py-2.5 text-xs leading-relaxed text-[#595554] sm:text-sm">
              {activeModule.summary[locale]}
            </p>

            <div className="space-y-3">
              {activeModule.functions.map((fn) => (
                <div
                  key={fn.signature}
                  className="rounded-xl border border-[#462c17]/15 bg-[#f7f4ef] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <code className="font-mono text-xs font-bold text-[#462c17] sm:text-sm">
                      def {fn.signature}
                    </code>
                    <div className="flex items-center gap-2">
                      {fn.io && (
                        <span className="rounded-md border border-[#462c17]/15 bg-white px-2 py-0.5 font-mono text-[10px] text-[#595554]">
                          {fn.io}
                        </span>
                      )}
                      <span className="rounded-full bg-[#ff6a00]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#c2410c]">
                        {fn.lines}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-[#595554]">
                    {fn.flow.map((step) => (
                      <li key={step}>• {step}</li>
                    ))}
                  </ul>

                  {fn.why && (
                    <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-[#00b67d]/25 bg-[#ecfdf5] px-3 py-2 text-xs text-[#065f46]">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Why:</strong> {fn.why}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-[#595554]">
            {locale === 'vi'
              ? 'Không có module hoặc hàm nào khớp từ khóa tìm kiếm.'
              : 'No module or function matched your filter.'}
          </div>
        )}
      </div>
    </div>
  );
}
