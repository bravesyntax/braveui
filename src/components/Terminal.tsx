import type { ReactNode } from 'react';
import { cn } from '../lib/cn.js';
import { CopyButton } from './CopyButton.js';

export interface TerminalCommand {
  command: string;
  output?: ReactNode;
}

export interface TerminalProps {
  commands: readonly TerminalCommand[];
  label?: string;
  prompt?: string;
  className?: string;
}

/** A terminal-style command/output panel with per-command copy controls. */
export function Terminal({ commands, label = 'Terminal', prompt = '$', className }: TerminalProps) {
  return (
    <figure className={cn('braveui-terminal', className)}>
      <figcaption className="braveui-terminal__header">{label}</figcaption>
      <pre className="braveui-terminal__body" tabIndex={0} aria-label={label}>
        {commands.map((item, index) => <span className="braveui-terminal__entry" key={`${item.command}-${index}`}>
          <span className="braveui-terminal__command"><span aria-hidden="true">{prompt} </span><code>{item.command}</code><CopyButton text={item.command} label="Copy command" className="braveui-terminal__copy" /></span>
          {item.output !== undefined ? <span className="braveui-terminal__output">{item.output}</span> : null}
        </span>)}
      </pre>
    </figure>
  );
}
