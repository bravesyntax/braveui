'use client';

import { useState, type ChangeEvent } from 'react';
import { cn } from '../lib/cn.js';

export interface VersionOption {
  value: string;
  label: string;
}

export interface VersionSwitcherProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  versions: readonly VersionOption[];
  onChange?: (value: string) => void;
  className?: string;
}

/** A native, accessible version selector; the consumer controls route changes. */
export function VersionSwitcher({ label = 'Documentation version', value, defaultValue, versions, onChange, className }: VersionSwitcherProps) {
  const [selected, setSelected] = useState(value ?? defaultValue ?? versions[0]?.value ?? '');
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.currentTarget.value;
    if (value === undefined) setSelected(next);
    onChange?.(next);
  }

  return (
    <label className={cn('braveui-version-switcher', className)}>
      <span>{label}</span>
      <select value={value ?? selected} onChange={handleChange} aria-label={label}>
        {versions.map((version) => <option key={version.value} value={version.value}>{version.label}</option>)}
      </select>
    </label>
  );
}
