'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { cn } from '../lib/cn.js';
import { copyText } from '../lib/copy.js';

export interface CodeBlockProps {
  /** Source to render. Newlines become individual lines. */
  code: string;
  /** Shown as a badge and used for the copy hint. Purely informational. */
  language?: string;
  /** Displayed in the header bar, e.g. `src/app.tsx`. */
  filename?: string;
  /** 1-based line numbers to mark, e.g. `[3, 4]`. */
  highlight?: readonly number[];
  /** Show a gutter with line numbers. */
  showLineNumbers?: boolean;
  /** Soft-wrap long lines instead of scrolling horizontally. */
  wrap?: boolean;
  /** Set false to hide the copy button. */
  copyable?: boolean;
  /** Extra text for the copy button's accessible name. */
  copyLabel?: string;
  className?: string;
  /** Optional syntax-highlighted code markup. `code` remains the copyable source. */
  children?: ReactNode;
}

export function CodeBlock({
  code,
  language,
  filename,
  highlight,
  showLineNumbers = false,
  wrap = false,
  copyable = true,
  copyLabel,
  className,
  children,
}: CodeBlockProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lines = useMemo(() => code.replace(/\n$/, '').split('\n'), [code]);
  const marked = useMemo(() => new Set(highlight ?? []), [highlight]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(code);
    setStatus(ok ? 'copied' : 'failed');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2000);
  };

  const header = filename || language || copyable;

  return (
    <figure className={cn('braveui-code', wrap && 'braveui-code--wrap', className)}>
      {header ? (
        <figcaption className="braveui-code__bar">
          <span className="braveui-code__meta">
            {filename ? <span className="braveui-code__filename">{filename}</span> : null}
            {language ? <span className="braveui-code__lang">{language}</span> : null}
          </span>
          {copyable ? (
            <button
              type="button"
              className="braveui-code__copy"
              onClick={handleCopy}
              aria-label={
                copyLabel ??
                (filename ? `Copy ${filename}` : `Copy ${language ?? 'code'}`)
              }
            >
              <span aria-hidden="true" className="braveui-code__copy-icon">
                {status === 'copied' ? '✓' : '⧉'}
              </span>
              <span className="braveui-code__copy-text">
                {status === 'copied' ? 'Copied' : status === 'failed' ? 'Press Ctrl+C' : 'Copy'}
              </span>
            </button>
          ) : null}
        </figcaption>
      ) : null}

      <pre
        className={cn('braveui-code__pre', showLineNumbers && 'braveui-code__pre--numbered')}
        tabIndex={0}
      >
        <code className={cn('braveui-code__code', language && `language-${language}`)}>
          {children ?? lines.map((line, index) => {
            const number = index + 1;
            return (
              <span
                key={number}
                className={cn(
                  'braveui-code__line',
                  marked.has(number) && 'braveui-code__line--marked',
                )}
                data-line={showLineNumbers ? number : undefined}
              >
                {line || ' '}
              </span>
            );
          })}
        </code>
      </pre>

      <span role="status" aria-live="polite" className="braveui-sr-only">
        {status === 'copied' ? 'Code copied to clipboard' : ''}
        {status === 'failed' ? 'Copying failed' : ''}
      </span>
    </figure>
  );
}
