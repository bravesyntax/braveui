import type { HTMLAttributes, ButtonHTMLAttributes, ReactNode, ProgressHTMLAttributes, MeterHTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> { tone?: AlertTone; title?: ReactNode; }
export function Alert({ tone = 'info', title, className, children, ...props }: AlertProps) {
  return <div {...props} role={props.role ?? (tone === 'danger' ? 'alert' : 'status')} className={cn('braveui-alert', `braveui-alert--${tone}`, className)}><span className="braveui-alert__mark" aria-hidden="true">{tone === 'success' ? '✓' : tone === 'warning' ? '!' : tone === 'danger' ? '×' : 'i'}</span><div>{title ? <AlertTitle>{title}</AlertTitle> : null}{children ? <AlertDescription>{children}</AlertDescription> : null}</div></div>;
}
export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) { return <h3 {...props} className={cn('braveui-alert__title', className)} />; }
export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) { return <p {...props} className={cn('braveui-alert__description', className)} />; }

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> { tone?: AlertTone; title?: ReactNode; closeLabel?: string; onClose?: () => void; }
export function Toast({ tone = 'info', title, closeLabel = 'Dismiss notification', onClose, className, children, ...props }: ToastProps) {
  return <div {...props} role={tone === 'danger' ? 'alert' : 'status'} className={cn('braveui-toast', `braveui-toast--${tone}`, className)}><div>{title ? <strong>{title}</strong> : null}{children ? <p>{children}</p> : null}</div>{onClose ? <button type="button" onClick={onClose} aria-label={closeLabel}>×</button> : null}</div>;
}
export function ToastProvider({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} role={props.role ?? 'region'} aria-label={props['aria-label'] ?? 'Notifications'} aria-live={props['aria-live'] ?? 'polite'} aria-relevant={props['aria-relevant'] ?? 'additions text'} className={cn('braveui-toast-provider', className)} />; }
export function ToastAction({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) { return <button {...props} type={props.type ?? 'button'} className={cn('braveui-toast-action', className)} />; }

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> { value: number; max?: number; label: string; showValue?: boolean; }
export function ProgressBar({ value, max = 100, label, showValue = false, className, ...props }: ProgressBarProps) {
  const normalized = Math.max(0, Math.min(value, max));
  return <div {...props} className={cn('braveui-progress', className)}><div className="braveui-progress__label"><span>{label}</span>{showValue ? <span>{Math.round((normalized / max) * 100)}%</span> : null}</div><div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={normalized} className="braveui-progress__track"><span style={{ width: `${(normalized / max) * 100}%` }}/></div></div>;
}

export function CircularProgress({ value, max = 100, label, size = 52, className }: { value: number; max?: number; label: string; size?: number; className?: string }) {
  const progress = Math.max(0, Math.min(value / max, 1));
  const circumference = 2 * Math.PI * 20;
  return <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)} className={cn('braveui-circular-progress', className)} style={{ width: size, height: size }}><svg viewBox="0 0 48 48" aria-hidden="true"><circle className="braveui-circular-progress__track" cx="24" cy="24" r="20"/><circle className="braveui-circular-progress__value" cx="24" cy="24" r="20" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)}/></svg></span>;
}

export function Spinner({ label = 'Loading', size = 'md', className }: { label?: string; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return <span role="status" className={cn('braveui-spinner', `braveui-spinner--${size}`, className)}><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 9 9"/></svg><span className="braveui-sr-only">{label}</span></span>;
}

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> { shape?: 'text' | 'circle' | 'rect'; }
export function Skeleton({ shape = 'text', className, ...props }: SkeletonProps) { return <div {...props} aria-hidden="true" className={cn('braveui-skeleton', `braveui-skeleton--${shape}`, className)} />; }
export function LoadingState({ label = 'Loading content', className, ...props }: HTMLAttributes<HTMLDivElement> & { label?: string }) { return <div {...props} role="status" className={cn('braveui-loading-state', className)}><Spinner label={label}/><span>{label}</span></div>; }

export type StatusKind = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export function StatusDot({ status = 'neutral', label, className }: { status?: StatusKind; label: string; className?: string }) { return <span className={cn('braveui-status-dot', `braveui-status-dot--${status}`, className)}><span aria-hidden="true"/><span>{label}</span></span>; }
export function InlineStatus({ status = 'neutral', className, children, ...props }: HTMLAttributes<HTMLSpanElement> & { status?: StatusKind }) { return <span {...props} className={cn('braveui-inline-status', `braveui-inline-status--${status}`, className)}>{children}</span>; }

export function Meter({ label, className, ...props }: MeterHTMLAttributes<HTMLMeterElement> & { label: string }) { return <label className={cn('braveui-meter', className)}><span>{label}</span><meter {...props}/></label>; }
export function Progress({ label, className, ...props }: ProgressHTMLAttributes<HTMLProgressElement> & { label: string }) { return <label className={cn('braveui-native-progress', className)}><span>{label}</span><progress {...props}/></label>; }

export function Notice({ title, className, children, ...props }: HTMLAttributes<HTMLElement> & { title: ReactNode }) { return <aside {...props} className={cn('braveui-notice', className)}><strong>{title}</strong><div>{children}</div></aside>; }
