import { GitBranch } from 'lucide-react';
import { AIRFLOW_PREVIEW_DAGS } from '../../data/portfolioData';

export function AirflowPreview() {
  return (
    <div className="space-y-3">
      {AIRFLOW_PREVIEW_DAGS.map((dag) => (
        <div key={dag.dagId} className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[#c2410c]" />
              <span className="font-mono text-sm font-extrabold text-[#231f20]">{dag.dagId}</span>
              <span className="rounded-full border border-[#231f20]/30 bg-[#fff4ee] px-2.5 py-0.5 text-[11px] font-bold text-[#231f20]">
                {dag.trigger}: {dag.schedule}
              </span>
            </div>
            <span className="rounded-full bg-[#15803d]/20 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#00835a]">
              {dag.lastRun}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {dag.tasks.map((task, idx) => (
              <div key={task} className="flex items-center gap-2">
                <span className="rounded-lg border border-[#00835a]/40 bg-[#ecfdf5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#065f46]">
                  {task}
                </span>
                {idx < dag.tasks.length - 1 && <span className="font-bold text-[#231f20]">→</span>}
              </div>
            ))}
          </div>
          <p className="mt-2 font-mono text-[11px] font-semibold text-[#5e5863]">
            Emits Asset: {dag.producesAsset}
          </p>
        </div>
      ))}
    </div>
  );
}
