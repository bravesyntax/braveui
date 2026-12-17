import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface Step {
  title: ReactNode;
  description?: ReactNode;
  /** Arbitrary content rendered under the description. */
  children?: ReactNode;
}

export interface StepsProps {
  steps: readonly Step[];
  /** 1-based index of the in-progress step. Omit to mark everything done. */
  current?: number;
  /** Accessible name for the list, e.g. "Installation steps". */
  label: string;
  className?: string;
}

export function Steps({ steps, current, label, className }: StepsProps) {
  return (
    <ol className={cn('braveui-steps', className)} aria-label={label}>
      {steps.map((step, index) => {
        const number = index + 1;
        const state =
          current === undefined || number < current
            ? 'complete'
            : number === current
              ? 'current'
              : 'upcoming';

        return (
          <li
            key={number}
            className={cn('braveui-steps__step', `braveui-steps__step--${state}`)}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="braveui-steps__marker" aria-hidden="true">
              {state === 'complete' ? '✓' : number}
            </span>
            <div className="braveui-steps__body">
              <p className="braveui-steps__title">{step.title}</p>
              {step.description ? (
                <div className="braveui-steps__description">{step.description}</div>
              ) : null}
              {step.children}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
