'use client';

import { useState } from 'react';
import { cn } from '../lib/cn.js';

export type FeedbackValue = 'yes' | 'no';

export interface FeedbackProps {
  question?: string;
  thanks?: string;
  onFeedback?: (value: FeedbackValue) => void;
  className?: string;
}

/** Tiny page-feedback control. Persist votes by wiring the callback to your own endpoint. */
export function Feedback({ question = 'Was this page helpful?', thanks = 'Thanks for your feedback.', onFeedback, className }: FeedbackProps) {
  const [vote, setVote] = useState<FeedbackValue | null>(null);

  function submit(value: FeedbackValue) {
    setVote(value);
    onFeedback?.(value);
  }

  return (
    <section className={cn('braveui-feedback', className)} aria-label="Page feedback">
      {vote ? <p role="status" aria-live="polite">{thanks}</p> : <>
        <p className="braveui-feedback__question">{question}</p>
        <div className="braveui-feedback__actions">
          <button type="button" onClick={() => submit('yes')}>Yes</button>
          <button type="button" onClick={() => submit('no')}>No</button>
        </div>
      </>}
    </section>
  );
}
