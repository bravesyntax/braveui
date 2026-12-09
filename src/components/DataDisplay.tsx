import type { HTMLAttributes, AnchorHTMLAttributes, ReactNode, OlHTMLAttributes, LiHTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> { name: string; src?: string; size?: 'sm' | 'md' | 'lg'; }
export function Avatar({ name, src, size = 'md', className, ...props }: AvatarProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');
  return <span {...props} role="img" aria-label={name} className={cn('braveui-avatar', `braveui-avatar--${size}`, className)}>{src ? <img src={src} alt="" loading="lazy"/> : initials}</span>;
}
export function AvatarGroup({ label = 'People', className, children, ...props }: HTMLAttributes<HTMLDivElement> & { label?: string }) { return <div {...props} role="group" aria-label={label} className={cn('braveui-avatar-group', className)}>{children}</div>; }

export interface StatCardProps extends HTMLAttributes<HTMLElement> { label: ReactNode; value: ReactNode; detail?: ReactNode; trend?: 'up' | 'down' | 'neutral'; }
export function StatCard({ label, value, detail, trend, className, ...props }: StatCardProps) {
  return <article {...props} className={cn('braveui-stat-card', className)}><p>{label}</p><strong>{value}</strong>{detail ? <small className={trend ? `braveui-trend--${trend}` : undefined}>{detail}</small> : null}</article>;
}
export function StatGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={cn('braveui-stat-grid', className)} />; }
export function Metric({ label, value, note, className }: { label: ReactNode; value: ReactNode; note?: ReactNode; className?: string }) { return <div className={cn('braveui-metric', className)}><dt>{label}</dt><dd>{value}</dd>{note ? <small>{note}</small> : null}</div>; }
export function MetricGrid({ className, ...props }: HTMLAttributes<HTMLDListElement>) { return <dl {...props} className={cn('braveui-metric-grid', className)} />; }

export function Timeline({ label = 'Timeline', className, ...props }: OlHTMLAttributes<HTMLOListElement> & { label?: string }) { return <ol {...props} aria-label={label} className={cn('braveui-timeline', className)} />; }
export function TimelineItem({ title, date, className, children, ...props }: LiHTMLAttributes<HTMLLIElement> & { title: ReactNode; date?: ReactNode }) { return <li {...props} className={cn('braveui-timeline__item', className)}><div className="braveui-timeline__marker" aria-hidden="true"/><div>{date ? <time className="braveui-timeline__date">{date}</time> : null}<h3>{title}</h3><div>{children}</div></div></li>; }
export function ActivityFeed({ label = 'Recent activity', className, ...props }: OlHTMLAttributes<HTMLOListElement> & { label?: string }) { return <ol {...props} aria-label={label} className={cn('braveui-activity-feed', className)} />; }
export function ActivityItem({ actor, action, time, className, children, ...props }: LiHTMLAttributes<HTMLLIElement> & { actor: ReactNode; action: ReactNode; time?: string }) { return <li {...props} className={cn('braveui-activity-item', className)}><div><strong>{actor}</strong> {action}{children}</div>{time ? <time>{time}</time> : null}</li>; }

export function KeyValue({ term, value, className }: { term: ReactNode; value: ReactNode; className?: string }) { return <div className={cn('braveui-key-value', className)}><dt>{term}</dt><dd>{value}</dd></div>; }
export function KeyValueList({ className, ...props }: HTMLAttributes<HTMLDListElement>) { return <dl {...props} className={cn('braveui-key-value-list', className)} />; }

export function QuoteCard({ quote, author, role, className }: { quote: ReactNode; author?: ReactNode; role?: ReactNode; className?: string }) { return <figure className={cn('braveui-quote-card', className)}><blockquote>{quote}</blockquote>{author ? <figcaption><strong>{author}</strong>{role ? <span>{role}</span> : null}</figcaption> : null}</figure>; }
export interface TestimonialCardProps extends HTMLAttributes<HTMLElement> { quote: ReactNode; author: string; role?: string; avatar?: string; rating?: number; }
export function TestimonialCard({ quote, author, role, avatar, rating, className, ...props }: TestimonialCardProps) { return <figure {...props} className={cn('braveui-testimonial', className)}>{rating ? <p aria-label={`${rating} out of 5 stars`} className="braveui-rating">{'★'.repeat(Math.min(5, Math.max(1, rating)))}</p> : null}<blockquote>{quote}</blockquote><figcaption><Avatar name={author} {...(avatar ? { src: avatar } : {})} size="sm"/><span><strong>{author}</strong>{role ? <small>{role}</small> : null}</span></figcaption></figure>; }

export interface PricingCardProps extends HTMLAttributes<HTMLElement> { name: string; price: ReactNode; period?: string; description?: ReactNode; features: ReactNode[]; action?: ReactNode; featured?: boolean; }
export function PricingCard({ name, price, period = 'month', description, features, action, featured = false, className, ...props }: PricingCardProps) { return <article {...props} className={cn('braveui-pricing-card', featured && 'is-featured', className)}><h3>{name}</h3>{description ? <p>{description}</p> : null}<p className="braveui-pricing-card__price"><strong>{price}</strong><span> / {period}</span></p><ul>{features.map((feature, index) => <li key={index}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>{action ? <div className="braveui-pricing-card__action">{action}</div> : null}</article>; }

export interface FeatureCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> { title: ReactNode; icon?: ReactNode; description?: ReactNode; href?: string; }
export function FeatureCard({ title, icon, description, href, className, ...props }: FeatureCardProps) { const content = <>{icon ? <span className="braveui-feature-card__icon" aria-hidden="true">{icon}</span> : null}<h3>{title}</h3>{description ? <p>{description}</p> : null}</>; return href ? <a {...props as AnchorHTMLAttributes<HTMLAnchorElement>} href={href} className={cn('braveui-feature-card', className)}>{content}</a> : <article {...props} className={cn('braveui-feature-card', className)}>{content}</article>; }
export function FeatureGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={cn('braveui-feature-grid', className)} />; }
export function LogoCloud({ label = 'Trusted by', className, children, ...props }: HTMLAttributes<HTMLElement> & { label?: string }) { return <section {...props} aria-label={label} className={cn('braveui-logo-cloud', className)}><p>{label}</p><ul>{children}</ul></section>; }
export function LogoItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) { return <li {...props} className={cn('braveui-logo-item', className)} />; }

export function Chip({ tone = 'neutral', className, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger' }) { return <span {...props} className={cn('braveui-chip', `braveui-chip--${tone}`, className)} />; }
export function ChipGroup({ label = 'Tags', className, children, ...props }: HTMLAttributes<HTMLDivElement> & { label?: string }) { return <div {...props} role="group" aria-label={label} className={cn('braveui-chip-group', className)}>{children}</div>; }
