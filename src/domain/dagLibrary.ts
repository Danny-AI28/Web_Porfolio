import type { DagModuleDoc } from '../data/dagFunctionLib';

export function filterModulesByQuery(modules: DagModuleDoc[], rawQuery: string): DagModuleDoc[] {
  const normalized = rawQuery.trim().toLowerCase().replace(/^def\s+/, '');
  if (!normalized) return modules;

  return modules.filter((mod) => {
    const inHeader =
      mod.title.toLowerCase().includes(normalized) ||
      mod.filePath.toLowerCase().includes(normalized) ||
      mod.group.toLowerCase().includes(normalized) ||
      mod.summary.vi.toLowerCase().includes(normalized) ||
      mod.summary.en.toLowerCase().includes(normalized);
    if (inHeader) return true;

    return mod.functions.some(
      (fn) =>
        fn.signature.toLowerCase().includes(normalized) ||
        fn.flow.some((step) => step.toLowerCase().includes(normalized)) ||
        (fn.why?.toLowerCase().includes(normalized) ?? false),
    );
  });
}
