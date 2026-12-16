'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface DialogProps {
  title: ReactNode;
  children?: ReactNode;
  description?: ReactNode;
  /** Controlled open state. Pair with `onOpenChange`. */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Accessible label for the close button. */
  closeLabel?: string;
  className?: string;
}

/**
 * A modal built on the native `<dialog>` element: focus trapping, Escape to
 * close and the top layer come from the platform, not from JavaScript.
 */
export function Dialog({
  title,
  children,
  description,
  open,
  defaultOpen = false,
  onOpenChange,
  closeLabel = 'Close dialog',
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  const close = () => {
    if (open === undefined) setInternalOpen(false);
    onOpenChange?.(false);
  };

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn('braveui-dialog', className)}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="braveui-dialog__panel">
        <div className="braveui-dialog__header">
          <h2 id={titleId} className="braveui-dialog__title">
            {title}
          </h2>
          <button
            type="button"
            className="braveui-dialog__close"
            aria-label={closeLabel}
            onClick={close}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {description ? (
          <p id={descriptionId} className="braveui-dialog__description">
            {description}
          </p>
        ) : null}
        <div className="braveui-dialog__body">{children}</div>
      </div>
    </dialog>
  );
}
