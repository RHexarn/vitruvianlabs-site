import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface CopyCodeBlockProps {
  title: string;
  code: string;
  icon?: 'terminal' | 'code';
}

export const CopyCodeBlock: React.FC<CopyCodeBlockProps> = ({
  title,
  code,
  icon = 'terminal',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <div className="card-basalt overflow-hidden">
      <div className="flex items-center justify-between border-b border-ionic px-4 py-2.5 bg-marble/70">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-alabaster">
          {icon === 'terminal' && <Terminal className="h-3.5 w-3.5 text-electrum" />}
          <span>{title}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-stone border border-ionic px-2.5 py-1 font-mono text-[10.5px] text-alabaster hover:border-gold/50 hover:text-electrum transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-verdigris" />
              <span className="text-verdigris">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ivory/95">
        <code>{code}</code>
      </pre>
    </div>
  );
};
