# braveui

> Free, open-source React UI library with 147 reusable components for documentation sites and product interfaces. MIT licensed, zero runtime dependencies, one rethemable CSS file.

[![npm version](https://img.shields.io/npm/v/%40bravesyntax%2Fbraveui?color=22c55e)](https://www.npmjs.com/package/@bravesyntax/braveui)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

BraveUI includes accessible, composable building blocks for actions, forms, feedback, data, layouts, navigation, developer documentation and content. React 18.2+ and 19 are supported.

## Install

```bash
npm install @bravesyntax/braveui
```

```tsx
import {
  Accordion, AnchorHeading, Badge, Banner, Breadcrumb, Callout, Card, CardGrid,
  CodeBlock, CodeDiff, CodeGroup, Collapsible, CopyButton, Dialog, EmptyState,
  Feedback, Figure, FileTree, ImageZoom, InlineCode, Kbd, Pagination, Preview,
  PropsTable, SearchDialog, Separator, Steps, Table, TableOfContents, Tabs,
  Terminal, Tooltip, VersionSwitcher,
} from '@bravesyntax/braveui';
import '@bravesyntax/braveui/styles.css';
```

React 18.2+ / 19. React and React DOM are peer dependencies; there are no runtime dependencies.

## Components

### CodeBlock

Syntax-highlighting agnostic. Pass a highlighter's React output as `children`; `code` stays the source used by the copy button. Includes a filename bar, line numbers and line highlighting.

```tsx
<CodeBlock
  language="tsx"
  filename="src/app.tsx"
  showLineNumbers
  highlight={[4, 5]}
  code={`export default function App() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>
    {count}
  </button>;
}`}
/>
```

```tsx
<CodeBlock language="tsx" code={rawSource}>
  <HighlightedCode source={rawSource} />
</CodeBlock>
```

- Copy status is announced through a polite `aria-live` region, not a toast.
- The `<pre>` is focusable and scrollable by keyboard.
- `wrap` soft-wraps instead of scrolling; `copyable={false}` hides the button.

### Tabs

Full WAI-ARIA tabs pattern: roving tabindex, arrow keys, `Home`/`End`, and a panel wired to its tab with `aria-labelledby`.

```tsx
<Tabs
  label="Package managers"
  items={[
    { id: 'npm', label: 'npm', content: <CodeBlock code="npm install @bravesyntax/braveui" language="bash" /> },
    { id: 'pnpm', label: 'pnpm', content: <CodeBlock code="pnpm add @bravesyntax/braveui" language="bash" /> },
    { id: 'yarn', label: 'yarn', content: <CodeBlock code="yarn add @bravesyntax/braveui" language="bash" />, disabled: true },
  ]}
/>
```

Controlled with `value` + `onValueChange`, uncontrolled with `defaultValue`. `orientation="vertical"` switches the arrow-key axis.

### FileTree

Renders a keyboard-operable `role="tree"` with nested `role="group"` lists. Arrow keys move between items and expand/collapse folders; `Home`/`End` move to the first/last visible item. Enter/Space activates a folder or selects a file when `onSelect` is supplied.

```tsx
<FileTree
  label="Project structure"
  nodes={[
    {
      name: 'src',
      type: 'dir',
      children: [
        { name: 'index.ts' },
        { name: 'app.tsx', badge: 'new' },
        { name: 'legacy.tsx', tone: 'muted' },
      ],
    },
    { name: 'package.json' },
    { name: 'README.md' },
  ]}
/>
```

Extensions get their own colour (`ts`/`tsx`/`json`/`md`/`css`/`html`). Use `id` for stable selection keys, `selectedId` + `onSelect` for selection, and `tone` for visual emphasis.

### Callout

```tsx
<Callout variant="warning" title="Peer dependency">
  @bravesyntax/braveui expects React 18.2 or newer.
</Callout>
```

`note` · `tip` · `warning` · `danger`. `danger` uses `role="alert"` so it is announced assertively; the rest use `role="note"`.

### Steps

```tsx
<Steps
  label="Setup"
  current={2}
  steps={[
    { title: 'Install', description: <CodeBlock code="npm install @bravesyntax/braveui" language="bash" /> },
    { title: 'Import styles', description: 'Add one line to your root layout.' },
    { title: 'Ship', description: 'That is the whole setup.' },
  ]}
/>
```

Omit `current` to mark every step complete.

### Preview

A framed stage with an optional label and caption — the container half of a docs example.

```tsx
<Preview label="Default" caption="The pill variant on a light surface.">
  <Button variant="pill">Get started</Button>
</Preview>
```

`transparent` draws a checkerboard so alpha is visible; `flush` removes the padding.

### Kbd

```tsx
<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
```

### CodeGroup

The package-manager row every install page needs — one tab strip over real code blocks, so each variant keeps its own copy button.

```tsx
<CodeGroup
  label="Install commands"
  items={[
    { id: 'npm', label: 'npm', code: 'npm i @bravesyntax/braveui', language: 'bash' },
    { id: 'pnpm', label: 'pnpm', code: 'pnpm add @bravesyntax/braveui', language: 'bash' },
    { id: 'yarn', label: 'yarn', code: 'yarn add @bravesyntax/braveui', language: 'bash' },
  ]}
/>
```

### Search, media, and release helpers

These components stay provider-agnostic: pass a small local index to `SearchDialog`, connect `Feedback` to your own endpoint, and use `VersionSwitcher`'s callback with your router.

```tsx
<SearchDialog items={[
  { title: 'Installation', href: '/docs/install', description: 'Install and configure', keywords: ['setup'] },
  { title: 'API', href: '/docs/api', description: 'Component reference' },
]} />

<VersionSwitcher
  defaultValue="v2"
  versions={[{ value: 'v2', label: 'v2 (latest)' }, { value: 'v1', label: 'v1' }]}
  onChange={(version) => router.push(`/docs/${version}`)}
/>

<Feedback onFeedback={(vote) => savePageFeedback(vote)} />

<ImageZoom src="/architecture.png" alt="Service architecture diagram" caption="Request flow" />
```

`SearchDialog` opens with `Ctrl/⌘+K`, filters titles/descriptions/keywords, and uses native dialog keyboard behavior. It is intended for a small caller-supplied index; connect a search provider for large documentation sets. Feedback is local until your callback stores the vote.

### Code changes and terminals

`CodeDiff` accepts precomputed unified lines so it works with any syntax highlighter or diff engine. `Terminal` shows copyable commands and optional output; `CopyButton` copies arbitrary text.

```tsx
<CodeDiff filename="config.ts" lines={[
  { type: 'context', oldLine: 1, newLine: 1, code: 'export default {' },
  { type: 'removed', oldLine: 2, code: '  strict: false,' },
  { type: 'added', newLine: 2, code: '  strict: true,' },
]} />

<Terminal label="Install" commands={[
  { command: 'npm install @bravesyntax/braveui', output: 'added @bravesyntax/braveui' },
]} />

<CopyButton text="npm install @bravesyntax/braveui" label="Copy install command" />
```

### Component catalog

All 147 named exports are available from the `braveui` package entry point. Use the groups below to find the right building block; interactive pieces are keyboard operable and static pieces can render in server components.

| Category | Components |
| --- | --- |
| Actions | `Button`, `IconButton`, `ButtonGroup`, `LinkButton`, `CloseButton`, `Toggle`, `ToggleGroup`, `SegmentedControl`, `ActionMenu`, `ActionMenuItem`, `CopyableText`, `FloatingActionButton` |
| Forms | `TextField`, `TextareaField`, `CheckboxField`, `RadioOption`, `RadioFieldset`, `SwitchField`, `SelectField`, `SearchField`, `NumberField`, `PasswordField`, `PinInput`, `RangeField`, `FileDropzone`, `Fieldset`, `FieldLabel`, `FieldHint`, `FieldError`, `FormSection`, `FormRow`, `InputGroup`, `InputAddon`, `InputClearButton` |
| Feedback and loading | `Alert`, `AlertTitle`, `AlertDescription`, `Toast`, `ToastProvider`, `ToastAction`, `ProgressBar`, `CircularProgress`, `Spinner`, `Skeleton`, `LoadingState`, `StatusDot`, `InlineStatus`, `Meter`, `Progress`, `Notice` |
| Data and product cards | `Avatar`, `AvatarGroup`, `StatCard`, `StatGrid`, `Metric`, `MetricGrid`, `Timeline`, `TimelineItem`, `ActivityFeed`, `ActivityItem`, `KeyValue`, `KeyValueList`, `QuoteCard`, `TestimonialCard`, `PricingCard`, `FeatureCard`, `FeatureGrid`, `LogoCloud`, `LogoItem`, `Chip`, `ChipGroup` |
| Layout | `Container`, `Section`, `Stack`, `Inline`, `Grid`, `SplitPane`, `Surface`, `Inset`, `AspectRatio`, `PageHeader`, `PageSection`, `StickyPanel`, `DashboardLayout`, `MasonryGrid`, `Center` |
| Navigation | `Navbar`, `NavGroup`, `NavItem`, `Sidebar`, `SidebarItem`, `SubNav`, `BackLink`, `LinkTabs`, `Toolbar`, `ScrollProgress`, `SkipLink` |
| Developer documentation | `HttpMethodBadge`, `ApiEndpoint`, `ApiParameter`, `ApiParameterTable`, `PropsPanel`, `CodePreview`, `CopyableCode`, `FileHeader`, `PackageInstall`, `PackageManagerTabs`, `ChangelogList`, `ChangelogEntry`, `VersionBadge`, `LinkPreview`, `TerminalWindow`, `KeyboardShortcut`, `ContributionCard` |
| Documentation and content | `CodeBlock`, `FileTree`, `Steps`, `Callout`, `Tabs`, `Preview`, `Kbd`, `Accordion`, `Badge`, `Banner`, `Breadcrumb`, `Card`, `CardGrid`, `Dialog`, `EmptyState`, `Pagination`, `PropsTable`, `Separator`, `Table`, `TableOfContents`, `CodeGroup`, `AnchorHeading`, `InlineCode`, `Figure`, `Collapsible`, `Tooltip`, `CopyButton`, `ImageZoom`, `CodeDiff`, `VersionSwitcher`, `Feedback`, `SearchDialog`, `Terminal` |

## Theming

Surface, text, accent, radius and font tokens are custom properties. Override them on `:root` or scope them to a wrapper:

```css
:root {
  --braveui-accent: #e11d48;
  --braveui-radius: 6px;
  --braveui-font-mono: "JetBrains Mono", monospace;
}
```

Dark mode follows `prefers-color-scheme` automatically. Force it with `data-theme`:

```html
<html data-theme="dark">   <!-- or light -->
```

Selectors are wrapped in `:where()`, so specificity is `0` — your own CSS always wins.

## Bundle

Import only what you use — tree-shaking drops unused JavaScript components. The stylesheet contains styles for the full component set and can be imported once from your app's root layout.

## Accessibility

| Component | Pattern tested |
| --- | --- |
| `Tabs` | WAI-ARIA tabs, roving tabindex, arrow/Home/End keyboard model |
| `Accordion` | disclosure pattern with `aria-expanded` + `aria-controls` on labelled regions |
| `FileTree` | WAI-ARIA tree with roving focus, arrow keys, Home/End, and collapsible folders |
| `Callout` | `role="note"` / `role="alert"` with `aria-label` |
| `Steps` | ordered list with `aria-current="step"` |
| `CodeBlock` | focusable scroll region, polite live region for copy status |
| `Breadcrumb` | nested-page trail with `aria-current="page"` on the last crumb |
| `Dialog` | native `<dialog>` modal: focus trap, Escape, backdrop dismiss |
| `Banner` | labelled region with an accessible dismiss button |
| `TableOfContents` | labelled nav with `aria-current` on the active heading |
| `Tooltip` | tip attached as `aria-describedby` only while visible |
| `ImageZoom`, `SearchDialog` | native modal dialog, Escape dismissal, and focus restoration |
| `Collapsible` | native `<details>`/`<summary>` disclosure, works without JS |

The keyboard model lives in `nextTabIndex()` as a pure function, so it is unit tested rather than assumed.

## Testing

```bash
npm test          # builds to dist/, then runs 25 node:test cases
npm run typecheck
```

Markup is asserted with `react-dom/server` — no jsdom, no browser, tests run in under a second.

## License

[MIT](LICENSE) © [bravesyntax](https://github.com/bravesyntax)
