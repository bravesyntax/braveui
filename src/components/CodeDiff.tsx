import type { ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export interface CodeDiffLine {
  type: 'context' | 'added' | 'removed';
  code: ReactNode;
  oldLine?: number;
  newLine?: number;
}

export interface CodeDiffProps {
  lines: readonly CodeDiffLine[];
  label?: string;
  filename?: string;
  className?: string;
}

/** Render precomputed unified diff lines; syntax-highlighted React nodes are supported. */
export function CodeDiff({ lines, label = 'Code changes', filename, className }: CodeDiffProps) {
  const additions = lines.filter((line) => line.type === 'added').length;
  const removals = lines.filter((line) => line.type === 'removed').length;
  return (
    <figure className={cn('braveui-code-diff', className)}>
      <figcaption className="braveui-code-diff__header">
        <span>{filename ?? label}</span><span aria-label={`${additions} additions, ${removals} removals`}>+{additions} · −{removals}</span>
      </figcaption>
      <div className="braveui-code-diff__scroll" role="region" aria-label={label} tabIndex={0}>
        <table>
          <tbody>
            {lines.map((line, index) => (
              <tr key={`${line.type}-${line.oldLine ?? ''}-${line.newLine ?? ''}-${index}`} className={`braveui-code-diff__line braveui-code-diff__line--${line.type}`}>
                <td className="braveui-code-diff__number" aria-hidden="true">{line.oldLine ?? ''}</td>
                <td className="braveui-code-diff__number" aria-hidden="true">{line.newLine ?? ''}</td>
                <td className="braveui-code-diff__marker" aria-hidden="true">{line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' '}</td>
                <td className="braveui-code-diff__code"><span className="braveui-sr-only">{line.type === 'added' ? 'Added: ' : line.type === 'removed' ? 'Removed: ' : ''}</span><code>{line.code}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
