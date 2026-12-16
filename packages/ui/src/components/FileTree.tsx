'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { cn } from '../lib/cn.js';

export interface FileNode {
  name: string;
  id?: string;
  /** Defaults to `file`. A node with `children` is treated as a directory. */
  type?: 'file' | 'dir';
  children?: readonly FileNode[];
  /** Optional tag shown next to the name, e.g. `new`. */
  badge?: string;
  /** `muted` dims the entry, `accent` highlights it. */
  tone?: 'default' | 'muted' | 'accent';
}

export interface FileTreeProps {
  nodes: readonly FileNode[];
  /** Accessible name for the tree, e.g. "Project structure". */
  label: string;
  /** Render directories expanded on first paint. Defaults to true. */
  defaultExpanded?: boolean;
  /** Selected node id/name from `onSelect`; selection is optional. */
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

const EXTENSION_TONES: Record<string, string> = {
  ts: 'ts', tsx: 'tsx', js: 'js', jsx: 'jsx', json: 'json', md: 'md', css: 'css', html: 'html',
};

function extensionOf(name: string): string | null {
  const match = /\.([a-z0-9]+)$/i.exec(name);
  return match?.[1]?.toLowerCase() ?? null;
}

function glyphFor(node: FileNode): string {
  if (node.type === 'dir' || node.children) return '▾';
  const ext = extensionOf(node.name);
  if (ext && EXTENSION_TONES[ext]) return '·';
  if (node.name.startsWith('.')) return '◦';
  return '·';
}

function nodeId(node: FileNode, path: readonly number[]) {
  return node.id ?? path.join('.');
}

function collectDirectories(nodes: readonly FileNode[], path: readonly number[] = [], ids: string[] = []) {
  nodes.forEach((node, index) => {
    const nextPath = [...path, index];
    if (node.type === 'dir' || node.children) {
      ids.push(nodeId(node, nextPath));
      if (node.children) collectDirectories(node.children, nextPath, ids);
    }
  });
  return ids;
}

interface VisibleNode { id: string; parentId: string | undefined; node: FileNode; isDir: boolean; hasChildren: boolean }

function visibleNodes(nodes: readonly FileNode[], expanded: ReadonlySet<string>, path: readonly number[] = [], parentId?: string): VisibleNode[] {
  const result: VisibleNode[] = [];
  nodes.forEach((node, index) => {
    const nextPath = [...path, index];
    const id = nodeId(node, nextPath);
    const isDir = node.type === 'dir' || Boolean(node.children);
    const hasChildren = Boolean(node.children?.length);
    result.push({ id, parentId, node, isDir, hasChildren });
    if (hasChildren && expanded.has(id)) result.push(...visibleNodes(node.children!, expanded, nextPath, id));
  });
  return result;
}

function Row({ node, expanded, isDir }: { node: FileNode; expanded: boolean; isDir: boolean }) {
  const ext = extensionOf(node.name);
  return (
    <span className="braveui-tree__row">
      <span className={cn('braveui-tree__glyph', isDir && 'braveui-tree__glyph--dir')} aria-hidden="true">
        {isDir && !expanded ? '▸' : isDir ? '▾' : glyphFor(node)}
      </span>
      <span className={cn(
        'braveui-tree__name', ext && `braveui-tree__name--${ext}`,
        node.tone === 'muted' && 'braveui-tree__name--muted',
        node.tone === 'accent' && 'braveui-tree__name--accent',
      )}>{node.name}</span>
      {node.badge ? <span className="braveui-tree__badge">{node.badge}</span> : null}
    </span>
  );
}

function Branch({
  nodes, path = [], expanded, focusedId, selectedId, onFocusNode, onActivate,
}: {
  nodes: readonly FileNode[]; path?: readonly number[] | undefined; expanded: ReadonlySet<string>; focusedId?: string | undefined;
  selectedId?: string | undefined; onFocusNode: (id: string) => void; onActivate: (id: string, node: FileNode, isDir: boolean) => void;
}) {
  return (
    <ul role="group" className="braveui-tree__group">
      {nodes.map((node, index) => {
        const nextPath = [...path, index];
        const id = nodeId(node, nextPath);
        const isDir = node.type === 'dir' || Boolean(node.children);
        const hasChildren = Boolean(node.children?.length);
        const isOpen = expanded.has(id);
        return (
          <li key={id} role="none" className="braveui-tree__item">
            <div
              role="treeitem"
              aria-expanded={isDir && hasChildren ? isOpen : undefined}
              aria-selected={selectedId === (node.id ?? id) ? true : undefined}
              aria-level={nextPath.length}
              tabIndex={focusedId === id ? 0 : -1}
              data-tree-id={id}
              className={cn('braveui-tree__node', isDir && 'braveui-tree__node--dir')}
              onFocus={() => onFocusNode(id)}
              onClick={() => onActivate(id, node, isDir)}
            >
              <Row node={node} expanded={isOpen} isDir={isDir} />
            </div>
            {hasChildren && isOpen ? <Branch
              nodes={node.children!} path={nextPath} expanded={expanded} focusedId={focusedId}
              selectedId={selectedId} onFocusNode={onFocusNode} onActivate={onActivate}
            /> : null}
          </li>
        );
      })}
    </ul>
  );
}

/** Keyboard-operable tree with roving focus, arrow navigation and collapsible folders. */
export function FileTree({ nodes, label, defaultExpanded = true, selectedId, onSelect, className }: FileTreeProps) {
  const initialDirectories = useMemo(() => collectDirectories(nodes), [nodes]);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded ? initialDirectories : []));
  const [focusedId, setFocusedId] = useState<string | undefined>(() => nodes.length ? nodeId(nodes[0]!, [0]) : undefined);
  const treeRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<string | null>(null);
  const visible = visibleNodes(nodes, expanded);

  useEffect(() => {
    if (!pendingFocus.current) return;
    const id = pendingFocus.current;
    pendingFocus.current = null;
    const element = [...(treeRef.current?.querySelectorAll<HTMLElement>('[data-tree-id]') ?? [])]
      .find((item) => item.dataset.treeId === id);
    element?.focus();
  }, [focusedId, expanded]);

  function moveFocus(id?: string) {
    if (!id) return;
    pendingFocus.current = id;
    setFocusedId(id);
  }

  function toggle(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function activate(id: string, node: FileNode, isDir: boolean) {
    setFocusedId(id);
    if (isDir) toggle(id);
    else if (onSelect) onSelect(node.id ?? id);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const currentId = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]')?.dataset.treeId;
    if (!currentId) return;
    const index = visible.findIndex((entry) => entry.id === currentId);
    const current = visible[index];
    if (!current) return;
    let nextId: string | undefined;
    switch (event.key) {
      case 'ArrowDown': nextId = visible[index + 1]?.id; break;
      case 'ArrowUp': nextId = visible[index - 1]?.id; break;
      case 'Home': nextId = visible[0]?.id; break;
      case 'End': nextId = visible.at(-1)?.id; break;
      case 'ArrowRight':
        if (current.isDir && current.hasChildren && !expanded.has(current.id)) { event.preventDefault(); toggle(current.id); return; }
        nextId = visible[index + 1]?.parentId === current.id ? visible[index + 1]?.id : undefined;
        break;
      case 'ArrowLeft':
        if (current.isDir && expanded.has(current.id)) { event.preventDefault(); toggle(current.id); return; }
        nextId = current.parentId;
        break;
      case 'Enter':
      case ' ': event.preventDefault(); activate(current.id, current.node, current.isDir); return;
      default: return;
    }
    event.preventDefault();
    moveFocus(nextId);
  }

  return (
    <div className={cn('braveui-tree', className)}>
      <div ref={treeRef} role="tree" aria-label={label} className="braveui-tree__root" onKeyDown={handleKeyDown}>
        {nodes.length ? <Branch nodes={nodes} expanded={expanded} focusedId={focusedId} selectedId={selectedId} onFocusNode={setFocusedId} onActivate={activate} /> : null}
      </div>
    </div>
  );
}
