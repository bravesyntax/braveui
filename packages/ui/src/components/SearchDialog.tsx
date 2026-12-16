'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { cn } from '../lib/cn.js';

export interface SearchItem {
  title: string;
  href: string;
  description?: string;
  keywords?: readonly string[];
}

export interface SearchDialogProps {
  items: readonly SearchItem[];
  label?: string;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
}

/** Provider-agnostic search dialog for a small local index; wire a search engine for large sites. */
export function SearchDialog({
  items,
  label = 'Search documentation',
  placeholder = 'Search pages…',
  emptyMessage = 'No matching pages.',
  className,
}: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dialogId = useId();
  const inputId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return items;
    return items.filter((item) => [item.title, item.description, ...(item.keywords ?? [])]
      .filter(Boolean).join(' ').toLocaleLowerCase().includes(term));
  }, [items, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <button type="button" className={cn('braveui-search-trigger', className)} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-controls={dialogId} aria-keyshortcuts="Control+K Meta+K">
        <span>{label}</span><kbd>⌘ K / Ctrl K</kbd>
      </button>
      <dialog ref={dialogRef} id={dialogId} className="braveui-search" aria-label={label} onClose={() => { setOpen(false); setQuery(''); }}>
        <div className="braveui-search__panel">
          <div className="braveui-search__bar">
            <label className="braveui-sr-only" htmlFor={inputId}>{label}</label>
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              placeholder={placeholder}
              onChange={(event) => setQuery(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.preventDefault();
                  dialogRef.current?.close();
                }
              }}
            />
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close search">Esc</button>
          </div>
          <ul className="braveui-search__results">
            {filtered.map((item) => <li key={item.href}><a href={item.href} onClick={() => dialogRef.current?.close()}>
              <span>{item.title}</span>{item.description ? <small>{item.description}</small> : null}
            </a></li>)}
            {filtered.length === 0 ? <li className="braveui-search__empty">{emptyMessage}</li> : null}
          </ul>
          <p className="braveui-search__hint">Search page titles and descriptions</p>
        </div>
      </dialog>
    </>
  );
}
