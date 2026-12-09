import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement as h } from 'react';

import {
  CodeBlock,
  Callout,
  Steps,
  Tabs,
  FileTree,
  Preview,
  Kbd,
  Accordion,
  Badge,
  Banner,
  Breadcrumb,
  Card,
  CardGrid,
  EmptyState,
  Pagination,
  Table,
  PropsTable,
  TableOfContents,
  Separator,
  Dialog,
  CodeGroup,
  AnchorHeading,
  InlineCode,
  Figure,
  Collapsible,
  Tooltip,
  cn,
  nextTabIndex,
} from '../dist/index.js';

const render = (node) => renderToStaticMarkup(node);

test('CodeBlock renders the filename, language and a labelled copy button', () => {
  const html = render(
    h(CodeBlock, { code: 'const a = 1;\nconst b = 2;', language: 'ts', filename: 'src/app.ts' }),
  );

  assert.match(html, /src\/app\.ts/);
  assert.match(html, />ts</);
  assert.match(html, /aria-label="Copy src\/app\.ts"/);
  assert.match(html, /type="button"/);
  assert.equal(html.split('const a = 1;').length - 1, 1, 'code renders exactly once');
});

test('CodeBlock numbers and marks lines on request', () => {
  const html = render(
    h(CodeBlock, { code: 'one\ntwo\nthree', showLineNumbers: true, highlight: [2] }),
  );

  assert.match(html, /data-line="1"/);
  assert.match(html, /data-line="3"/);
  assert.match(html, /braveui-code__line--marked/);
  assert.doesNotMatch(html, /data-line="4"/);
});

test('CodeBlock can hide the copy button', () => {
  const html = render(h(CodeBlock, { code: 'x', copyable: false }));
  assert.doesNotMatch(html, /Copy/);
  assert.doesNotMatch(html, /<figcaption/);
});

test('CodeBlock announces copy status through a polite live region', () => {
  const html = render(h(CodeBlock, { code: 'x' }));
  assert.match(html, /role="status"/);
  assert.match(html, /aria-live="polite"/);
});

test('Callout maps variants to the right role and accessible name', () => {
  const note = render(h(Callout, { children: 'heads up' }));
  assert.match(note, /role="note"/);
  assert.match(note, /aria-label="Note"/);

  const danger = render(h(Callout, { variant: 'danger', children: 'oops' }));
  assert.match(danger, /role="alert"/);
  assert.match(danger, /aria-label="Danger"/);

  const custom = render(h(Callout, { variant: 'tip', title: 'Shortcut', children: 'x' }));
  assert.match(custom, /aria-label="Shortcut"/);
  assert.match(custom, /braveui-callout--tip/);
});

test('Steps marks the active step with aria-current', () => {
  const html = render(
    h(Steps, {
      label: 'Install steps',
      current: 2,
      steps: [
        { title: 'Install', description: 'npm i @bravesyntax/braveui' },
        { title: 'Import', description: 'import { CodeBlock }' },
        { title: 'Ship' },
      ],
    }),
  );

  assert.match(html, /aria-label="Install steps"/);
  assert.equal(html.split('aria-current="step"').length - 1, 1, 'exactly one current step');
  assert.match(html, /braveui-steps__step--complete/);
  assert.match(html, /braveui-steps__step--upcoming/);
  assert.match(html, /✓/, 'completed steps show a check');
});

test('Tabs implements the ARIA tabs pattern with roving tabindex', () => {
  const html = render(
    h(Tabs, {
      label: 'Examples',
      items: [
        { id: 'npm', label: 'npm', content: 'npm i @bravesyntax/braveui' },
        { id: 'pnpm', label: 'pnpm', content: 'pnpm add braveui' },
        { id: 'yarn', label: 'yarn', content: 'yarn add braveui', disabled: true },
      ],
    }),
  );

  assert.match(html, /role="tablist"[^>]*aria-label="Examples"/);
  assert.match(html, /aria-orientation="horizontal"/);
  assert.equal(html.split('role="tab"').length - 1, 3);
  assert.equal(html.split('role="tabpanel"').length - 1, 1, 'one panel rendered');

  const selectedTabs = html.match(/role="tab"[^>]*aria-selected="true"/g) ?? [];
  assert.equal(selectedTabs.length, 1);

  const tabOrder = [...html.matchAll(/role="tab"[^>]*?tabindex="(-?\d+)"/g)].map((m) => m[1]);
  assert.deepEqual(tabOrder, ['0', '-1', '-1'], 'only the selected tab is tabbable');

  const tabId = /id="([^"]*tab-npm)"/.exec(html)?.[1];
  const labelledBy = /role="tabpanel"[^>]*aria-labelledby="([^"]+)"/.exec(html)?.[1];
  assert.ok(tabId, 'selected tab exists');
  assert.equal(labelledBy, tabId, 'panel points at its tab');
});

test('Tabs respects a controlled value', () => {
  const html = render(
    h(Tabs, {
      label: 'Examples',
      value: 'pnpm',
      items: [
        { id: 'npm', label: 'npm', content: 'a' },
        { id: 'pnpm', label: 'pnpm', content: 'b' },
      ],
    }),
  );
  assert.match(html, /aria-selected="true"[^>]*>pnpm|pnpm/);
  assert.match(html, /aria-labelledby="[^"]*tab-pnpm"/);
  assert.match(html, />b</);
});

test('FileTree exposes tree semantics and expansion state', () => {
  const html = render(
    h(FileTree, {
      label: 'Project structure',
      nodes: [
        { name: 'src', type: 'dir', children: [{ name: 'index.ts' }, { name: 'app.tsx' }] },
        { name: 'package.json' },
      ],
    }),
  );

  assert.match(html, /role="tree"[^>]*aria-label="Project structure"/);
  assert.equal(html.split('role="treeitem"').length - 1, 4);
  assert.match(html, /aria-expanded="true"/);
  assert.match(html, /role="group"/);
  assert.match(html, /braveui-tree__name--tsx/);
});

test('Preview and Kbd render their semantics', () => {
  const preview = render(
    h(Preview, { label: 'Default', caption: 'A button', children: 'button' }),
  );
  assert.match(preview, /<figure/);
  assert.match(preview, /Default/);
  assert.match(preview, /A button/);

  const kbd = render(h(Kbd, { children: 'Ctrl' }));
  assert.match(kbd, /<kbd[^>]*>Ctrl<\/kbd>/);
});

test('cn drops falsy values and flattens arrays', () => {
  assert.equal(cn('a', null, undefined, false, ['b', ['c']], 0), 'a b c 0');
  assert.equal(cn(), '');
});

test('nextTabIndex implements arrows, Home and End for both orientations', () => {
  assert.equal(nextTabIndex('ArrowRight', 3, 0, 'horizontal'), 1);
  assert.equal(nextTabIndex('ArrowRight', 3, 2, 'horizontal'), 0, 'wraps forward');
  assert.equal(nextTabIndex('ArrowLeft', 3, 0, 'horizontal'), 2, 'wraps backward');
  assert.equal(nextTabIndex('ArrowDown', 3, 1, 'vertical'), 2, 'vertical uses up/down');
  assert.equal(nextTabIndex('ArrowUp', 3, 0, 'vertical'), 2);
  assert.equal(nextTabIndex('ArrowRight', 3, 1, 'vertical'), -1, 'wrong axis is ignored');
  assert.equal(nextTabIndex('Home', 3, 2), 0);
  assert.equal(nextTabIndex('End', 3, 0), 2);
  assert.equal(nextTabIndex('a', 3, 0), -1, 'unrelated keys are not handled');
  assert.equal(nextTabIndex('ArrowRight', 0, 0), -1, 'empty list is safe');
});

test('Accordion wires triggers to panels with aria-expanded/controls', () => {
  const html = render(
    h(Accordion, {
      label: 'FAQ',
      defaultValue: ['a'],
      items: [
        { id: 'a', title: 'What is it?', content: 'A docs toolkit.' },
        { id: 'b', title: 'Is it free?', content: 'Yes, MIT.' },
      ],
    }),
  );

  assert.match(html, /role="group" aria-label="FAQ"/);
  assert.equal(html.split('aria-expanded="true"').length - 1, 1, 'one panel open');
  assert.equal(html.split('aria-expanded="false"').length - 1, 1, 'one panel closed');
  const openPanel = html.match(/id="([^"]+)" role="region"[^>]*>/);
  assert.ok(openPanel, 'open panel is a region');
  assert.equal(html.split('hidden=""').length - 1, 1, 'closed panel is hidden');
});

test('Badge and Banner expose variants and a dismiss control', () => {
  assert.match(render(h(Badge, { variant: 'success', children: 'Stable' })), /braveui-badge--success/);
  assert.match(render(h(Badge, { children: 'beta' })), /braveui-badge--neutral/);

  const banner = render(
    h(Banner, { label: 'Release', children: 'v2 is out' }),
  );
  assert.match(banner, /role="region" aria-label="Release"/);
  assert.match(banner, /aria-label="Dismiss"/);
  assert.match(banner, /v2 is out/);

  const quiet = render(h(Banner, { dismissible: false, children: 'hi' }));
  assert.equal(quiet.includes('aria-label="Dismiss"'), false);
});

test('Breadcrumb marks the last crumb as the current page', () => {
  const html = render(
    h(Breadcrumb, {
      items: [
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: 'braveui' },
      ],
    }),
  );

  assert.match(html, /<nav aria-label="Breadcrumb"[^>]*>/);
  assert.match(html, /aria-current="page"/);
  assert.match(html, />braveui<\/span>/);
  assert.equal(html.split('aria-current="page"').length - 1, 1);

  const custom = render(
    h(Breadcrumb, {
      items: [
        { label: 'Home', href: '/' },
        { label: 'Now' },
      ],
      linkComponent: (props) => h('span', { 'data-router': '1', ...props }),
    }),
  );
  assert.match(custom, /<span data-router="1" href="\/"/);
});

test('Card renders as a link with safe external attrs', () => {
  const internal = render(
    h(Card, { title: 'Docs', description: 'Read the guide', href: '/docs' }),
  );
  assert.match(internal, /<a[^>]*href="\/docs"/);
  assert.equal(internal.includes('target='), false);

  const external = render(
    h(Card, { title: 'GitHub', href: 'https://example.com', external: true }),
  );
  assert.match(external, /target="_blank"/);
  assert.match(external, /rel="noopener noreferrer"/);

  const grid = render(h(CardGrid, { children: h(Card, { title: 'A' }) }));
  assert.match(grid, /braveui-card-grid/);
});

test('EmptyState, Pagination and Separator render their structure', () => {
  const empty = render(
    h(EmptyState, { title: 'No results', description: 'Try again', action: 'go' }),
  );
  assert.match(empty, /No results/);
  assert.match(empty, /Try again/);

  const pager = render(
    h(Pagination, {
      previous: { href: '/a', label: 'Intro' },
      next: { href: '/b', label: 'API' },
    }),
  );
  assert.match(pager, /rel="prev"/);
  assert.match(pager, /rel="next"/);
  assert.match(pager, /aria-label="Pagination"/);
  assert.equal(render(h(Pagination, {})), '', 'renders nothing without links');

  assert.match(render(h(Separator, { label: 'Section break' })), /aria-label="Section break"/);
  assert.match(render(h(Separator, { children: 'or' })), /role="separator"/);
});

test('Table and PropsTable provide captions and scoped headers', () => {
  const table = render(
    h(Table, { caption: 'Metrics', children: h('tbody', null, h('tr', null, h('td', null, '42'))) }),
  );
  assert.match(table, /<caption[^>]*>Metrics<\/caption>/);
  assert.match(table, /<table[^>]*>/);

  const props = render(
    h(PropsTable, {
      rows: [
        { name: 'size', type: "'sm' | 'lg'", default: "'sm'", description: 'Size' },
        { name: 'id', required: true, description: 'Unique id' },
      ],
    }),
  );
  assert.match(props, /<th scope="col">Prop<\/th>/);
  assert.match(props, /<th scope="row">/);
  assert.match(props, /required/);
  assert.match(props, /&#x27;sm&#x27; \| &#x27;lg&#x27;/);
});

test('TableOfContents marks the active heading and clamps depth', () => {
  const html = render(
    h(TableOfContents, {
      label: 'On this page',
      activeId: 'install',
      items: [
        { id: 'intro', title: 'Intro', depth: 1 },
        { id: 'install', title: 'Install', depth: 9 },
        { id: 'usage', title: 'Usage', depth: 2 },
      ],
    }),
  );

  assert.match(html, /aria-label="On this page"/);
  assert.match(html, /aria-current="true"/);
  assert.match(html, /braveui-toc__link--depth-3/, 'depth clamps at 3');
  assert.equal(html.split('aria-current="true"').length - 1, 1);
  assert.equal(render(h(TableOfContents, { items: [] })), '', 'empty list renders nothing');
});

test('Dialog labels itself and stays closed until hydration', () => {
  const html = render(
    h(Dialog, { title: 'Settings', description: 'Pick one', children: 'body' }),
  );

  assert.match(html, /<dialog[^>]*aria-labelledby=/);
  assert.equal(html.includes(' open'), false, 'server markup is closed');
  assert.match(html, /aria-label="Close dialog"/);
  assert.match(html, /Pick one/);

  // A controlled dialog opens in an effect after hydration, so the server
  // output stays closed and both renders match.
  const controlled = render(h(Dialog, { title: 'Now', open: true }));
  assert.equal(controlled.includes(' open'), false);
  assert.match(controlled, /aria-labelledby=/);
});

test('CodeGroup wraps CodeBlocks in a labelled tab strip', () => {
  const html = render(
    h(CodeGroup, {
      label: 'Install commands',
      items: [
        { id: 'npm', label: 'npm', code: 'npm i @bravesyntax/braveui', language: 'bash' },
        { id: 'pnpm', label: 'pnpm', code: 'pnpm add braveui', language: 'bash' },
      ],
    }),
  );

  assert.match(html, /braveui-codegroup/);
  assert.match(html, /role="tablist"/);
  assert.equal(html.split('npm i @bravesyntax/braveui').length - 1, 1, 'only the active panel renders');
  assert.match(html, /aria-label="Install commands"/);
});

test('AnchorHeading renders the heading id and a labelled permalink', () => {
  const html = render(h(AnchorHeading, { id: 'setup', level: 3, children: 'Setup' }));

  assert.match(html, /<h3 id="setup"/);
  assert.match(html, /href="#setup"/);
  assert.match(html, /aria-label="Permalink to this section"/);
  assert.match(html, /aria-hidden="true">#<\/span>/);
});

test('InlineCode and Figure render semantic markup', () => {
  const code = render(h(InlineCode, { children: 'npm i @bravesyntax/braveui' }));
  assert.match(code, /<code class="braveui-inline-code">npm i @bravesyntax\/braveui<\/code>/);

  const figure = render(
    h(Figure, { src: '/shot.png', alt: 'A screenshot', caption: 'The result' }),
  );
  assert.match(figure, /<img[^>]*alt="A screenshot"/);
  assert.match(figure, /loading="lazy"/);
  assert.match(figure, /<figcaption[^>]*>The result<\/figcaption>/);
});

test('Collapsible uses native details/summary with open state', () => {
  const closed = render(
    h(Collapsible, { summary: 'Advanced options', children: 'Hidden body' }),
  );
  assert.match(closed, /<details class="braveui-collapsible">/);
  assert.match(closed, /<summary[^>]*>Advanced options<\/summary>/);
  assert.equal(closed.includes(' open'), false);

  const open = render(
    h(Collapsible, { summary: 'Advanced', defaultOpen: true, children: 'shown' }),
  );
  assert.match(open, /<details[^>]* open/);
});

test('Tooltip hides its bubble and only describes the trigger while shown', () => {
  const html = render(
    h(Tooltip, { content: 'Copies the snippet', children: h('button', { type: 'button' }, 'Copy') }),
  );

  assert.match(html, /role="tooltip"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /braveui-tooltip__bubble--hidden/);
  assert.equal(html.includes('aria-describedby'), false, 'no description while hidden');
});
