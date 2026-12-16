'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/cn.js';
import { copyText } from '../lib/copy.js';

export interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

/** Copy arbitrary text and announce the result to assistive technology. */
export function CopyButton({ text, label = 'Copy', className }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function handleCopy() {
    const copied = await copyText(text);
    setStatus(copied ? 'copied' : 'failed');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 1800);
  }

  return (
    <>
      <button type="button" className={cn('braveui-copy-button', className)} onClick={handleCopy}>
        {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : label}
      </button>
      <span role="status" aria-live="polite" className="braveui-sr-only">
        {status === 'copied' ? 'Copied to clipboard' : status === 'failed' ? 'Copying failed' : ''}
      </span>
    </>
  );
}
