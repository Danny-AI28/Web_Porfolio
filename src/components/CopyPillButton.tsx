import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyPillButtonProps {
  label: string;
  value: string;
  className?: string;
}

export function CopyPillButton({ label, value, className }: CopyPillButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable in insecure context
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        className ??
        'flex items-center gap-1 rounded-full border border-[#462c17]/25 bg-[#fffaeb] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#462c17] hover:bg-[#ff6a00]/15'
      }
    >
      {copied ? <Check className="h-3 w-3 text-[#00835a]" /> : <Copy className="h-3 w-3" />}
      {label}
    </button>
  );
}
