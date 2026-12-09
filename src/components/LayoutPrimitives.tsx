import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> { size?: 'sm' | 'md' | 'lg' | 'full'; }
export function Container({ size = 'lg', className, ...props }: ContainerProps) { return <div {...props} className={cn('braveui-container', `braveui-container--${size}`, className)} />; }
export interface SectionProps extends HTMLAttributes<HTMLElement> { spacing?: 'sm' | 'md' | 'lg'; }
export function Section({ spacing = 'md', className, ...props }: SectionProps) { return <section {...props} className={cn('braveui-section', `braveui-section--${spacing}`, className)} />; }
export function Stack({ gap = 'md', className, ...props }: HTMLAttributes<HTMLDivElement> & { gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' }) { return <div {...props} className={cn('braveui-stack', `braveui-stack--${gap}`, className)} />; }
export function Inline({ gap = 'md', align = 'center', className, ...props }: HTMLAttributes<HTMLDivElement> & { gap?: 'sm' | 'md' | 'lg'; align?: 'start' | 'center' | 'end' | 'baseline' }) { return <div {...props} className={cn('braveui-inline', `braveui-inline--${gap}`, `braveui-inline--${align}`, className)} />; }
export function Grid({ columns = 3, minColumn = '14rem', className, style, ...props }: HTMLAttributes<HTMLDivElement> & { columns?: number; minColumn?: string }) { return <div {...props} style={{ ...style, '--braveui-grid-columns': columns, '--braveui-grid-min-column': minColumn } as CSSProperties} className={cn('braveui-grid', className)} />; }

export interface SplitPaneProps extends HTMLAttributes<HTMLDivElement> { primary: ReactNode; secondary: ReactNode; reverseOnMobile?: boolean; }
export function SplitPane({ primary, secondary, reverseOnMobile = false, className, ...props }: SplitPaneProps) { return <div {...props} className={cn('braveui-split-pane', reverseOnMobile && 'braveui-split-pane--reverse-mobile', className)}><div>{primary}</div><div>{secondary}</div></div>; }
export function Surface({ tone = 'default', className, ...props }: HTMLAttributes<HTMLDivElement> & { tone?: 'default' | 'muted' | 'raised' }) { return <div {...props} className={cn('braveui-surface', `braveui-surface--${tone}`, className)} />; }
export function Inset({ size = 'md', className, ...props }: HTMLAttributes<HTMLDivElement> & { size?: 'sm' | 'md' | 'lg' }) { return <div {...props} className={cn('braveui-inset', `braveui-inset--${size}`, className)} />; }
export function AspectRatio({ ratio = '16 / 9', className, style, ...props }: HTMLAttributes<HTMLDivElement> & { ratio?: string }) { return <div {...props} style={{ ...style, aspectRatio: ratio }} className={cn('braveui-aspect-ratio', className)} />; }

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> { eyebrow?: ReactNode; title: ReactNode; description?: ReactNode; actions?: ReactNode; }
export function PageHeader({ eyebrow, title, description, actions, className, ...props }: PageHeaderProps) { return <header {...props} className={cn('braveui-page-header', className)}>{eyebrow ? <p className="braveui-page-header__eyebrow">{eyebrow}</p> : null}<div className="braveui-page-header__row"><div><h1>{title}</h1>{description ? <p>{description}</p> : null}</div>{actions ? <div>{actions}</div> : null}</div></header>; }
export interface PageSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> { title?: ReactNode; description?: ReactNode; headingId?: string; }
export function PageSection({ title, description, headingId, className, children, ...props }: PageSectionProps) { return <section {...props} aria-labelledby={title ? headingId : props['aria-labelledby']} className={cn('braveui-page-section', className)}>{title ? <header><h2 id={headingId}>{title}</h2>{description ? <p>{description}</p> : null}</header> : null}{children}</section>; }
export function StickyPanel({ top = '1rem', className, style, ...props }: HTMLAttributes<HTMLElement> & { top?: string }) { return <aside {...props} style={{ ...style, '--braveui-sticky-top': top } as CSSProperties} className={cn('braveui-sticky-panel', className)} />; }
export interface DashboardLayoutProps extends HTMLAttributes<HTMLDivElement> { sidebar: ReactNode; header?: ReactNode; }
export function DashboardLayout({ sidebar, header, className, children, ...props }: DashboardLayoutProps) { return <div {...props} className={cn('braveui-dashboard-layout', className)}><aside>{sidebar}</aside><div className="braveui-dashboard-layout__main">{header ? <header>{header}</header> : null}<main>{children}</main></div></div>; }
export function MasonryGrid({ columns = 3, className, style, ...props }: HTMLAttributes<HTMLDivElement> & { columns?: number }) { return <div {...props} style={{ ...style, '--braveui-masonry-columns': columns } as CSSProperties} className={cn('braveui-masonry', className)} />; }
export function Center({ maxWidth = '48rem', className, style, ...props }: HTMLAttributes<HTMLDivElement> & { maxWidth?: string }) { return <div {...props} style={{ ...style, '--braveui-center-max': maxWidth } as CSSProperties} className={cn('braveui-center', className)} />; }
