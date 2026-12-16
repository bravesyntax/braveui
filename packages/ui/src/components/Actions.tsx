import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { CopyButton } from './CopyButton.js';
import { cn } from '../lib/cn.js';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({ variant = 'primary', size = 'md', loading = false, disabled, className, children, ...props }: ButtonProps) {
  return <button {...props} disabled={disabled || loading} aria-busy={loading || undefined} className={cn('braveui-button', `braveui-button--${variant}`, `braveui-button--${size}`, className)}>
    {loading ? <SpinnerIcon /> : null}{children}
  </button>;
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function IconButton({ label, size = 'md', className, children, ...props }: IconButtonProps) {
  return <button {...props} type={props.type ?? 'button'} aria-label={label} title={props.title ?? label} className={cn('braveui-icon-button', `braveui-icon-button--${size}`, className)}>{children}</button>;
}

export function ButtonGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" className={cn('braveui-button-group', className)} {...props} />;
}

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function LinkButton({ variant = 'primary', className, ...props }: LinkButtonProps) {
  return <a {...props} className={cn('braveui-button', `braveui-button--${variant}`, className)} />;
}

export function CloseButton({ className, children, 'aria-label': label = 'Close', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} type={props.type ?? 'button'} aria-label={label} className={cn('braveui-close-button', className)}>{children ?? <span aria-hidden="true">×</span>}</button>;
}

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  pressed: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export function Toggle({ pressed, onPressedChange, className, onClick, children, ...props }: ToggleProps) {
  return <button {...props} type={props.type ?? 'button'} aria-pressed={pressed} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) onPressedChange?.(!pressed); }} className={cn('braveui-toggle', pressed && 'is-pressed', className)}>{children}</button>;
}

export interface ToggleOption { value: string; label: ReactNode; disabled?: boolean; }
export interface ToggleGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label: string;
  options: ToggleOption[];
  value: string;
  onValueChange: (value: string) => void;
}

export function ToggleGroup({ label, options, value, onValueChange, className, ...props }: ToggleGroupProps) {
  return <div {...props} role="group" aria-label={label} className={cn('braveui-toggle-group', className)}>{options.map((option) => <button key={option.value} type="button" disabled={option.disabled} aria-pressed={value === option.value} className="braveui-toggle" onClick={() => onValueChange(option.value)}>{option.label}</button>)}</div>;
}

export interface SegmentedControlProps extends ToggleGroupProps {}
export function SegmentedControl(props: SegmentedControlProps) { return <ToggleGroup {...props} className={cn('braveui-segmented', props.className)} />; }

export function ActionMenu({ label = 'Actions', className, children, ...props }: HTMLAttributes<HTMLDetailsElement> & { label?: string }) {
  return <details {...props} className={cn('braveui-action-menu', className)}><summary>{label}</summary><div className="braveui-action-menu__items">{children}</div></details>;
}

export function ActionMenuItem({ className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} type={props.type ?? 'button'} className={cn('braveui-action-menu__item', className)}>{children}</button>;
}

export interface CopyableTextProps extends HTMLAttributes<HTMLSpanElement> {
  value: string;
  copyLabel?: string;
}

export function CopyableText({ value, copyLabel = 'Copy', className, ...props }: CopyableTextProps) {
  return <span {...props} className={cn('braveui-copyable-text', className)}><code>{value}</code><CopyButton text={value} label={copyLabel} /></span>;
}

export interface FloatingActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: ReactNode;
}

export function FloatingActionButton({ label, icon, className, ...props }: FloatingActionButtonProps) {
  return <button {...props} type={props.type ?? 'button'} aria-label={label} className={cn('braveui-fab', className)}>{icon}<span>{label}</span></button>;
}

function SpinnerIcon() {
  return <svg aria-hidden="true" className="braveui-spinner-icon" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2.5"/><path d="M10 3a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="2.5"/></svg>;
}
