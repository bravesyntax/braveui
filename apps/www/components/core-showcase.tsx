"use client";

import { useState } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Callout,
  CodeBlock,
  FileTree,
  Kbd,
  ProgressBar,
  SegmentedControl,
  StatCard,
  Steps,
  SwitchField,
  Tabs,
  TextField,
} from "@bravesyntax/ui";
import "@bravesyntax/ui/styles.css";

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-card">
      <div className="border-b px-4 py-2 font-mono text-xs text-muted-foreground">{title}</div>
      <div className="flex flex-1 flex-col justify-center gap-3 p-5">{children}</div>
    </div>
  );
}

export function CoreShowcase() {
  const [view, setView] = useState("week");
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel title="Button · Badge · Kbd">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" size="sm">Delete</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">New</Badge>
          <Badge variant="success">Stable</Badge>
          <Badge variant="warning">Beta</Badge>
          <span className="ml-2 text-sm text-muted-foreground">
            Search <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>
          </span>
        </div>
      </Panel>

      <Panel title="Tabs + CodeBlock">
        <Tabs
          label="Package managers"
          items={[
            { id: "npm", label: "npm", content: <CodeBlock language="bash" code="npm install @bravesyntax/ui" /> },
            { id: "pnpm", label: "pnpm", content: <CodeBlock language="bash" code="pnpm add @bravesyntax/ui" /> },
            { id: "yarn", label: "yarn", content: <CodeBlock language="bash" code="yarn add @bravesyntax/ui" /> },
          ]}
        />
      </Panel>

      <Panel title="Callout · Alert">
        <Callout variant="tip" title="Pro tip">Selectors use :where(), so your CSS always wins.</Callout>
        <Alert tone="success" title="Deployed">Your docs are live.</Alert>
      </Panel>

      <Panel title="FileTree">
        <FileTree
          label="Project structure"
          nodes={[
            {
              name: "app",
              children: [
                { name: "layout.tsx" },
                { name: "page.tsx", tone: "accent", badge: "new" },
              ],
            },
            { name: "components", children: [{ name: "ui", children: [{ name: "button.tsx" }] }] },
            { name: "package.json", tone: "muted" },
          ]}
        />
      </Panel>

      <Panel title="Form controls">
        <TextField label="Email" name="core-email" type="email" placeholder="you@example.com" hint="We never share it." />
        <SwitchField label="Email notifications" description="Weekly product digest." defaultChecked />
        <SegmentedControl
          label="Range"
          value={view}
          onValueChange={setView}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
      </Panel>

      <Panel title="StatCard · ProgressBar · Avatar">
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Revenue" value="$48.2k" detail="+12.4%" trend="up" />
          <StatCard label="Churn" value="1.8%" detail="-0.3%" trend="down" />
        </div>
        <ProgressBar label="Storage" value={64} showValue />
        <AvatarGroup>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Alan Turing" />
          <Avatar name="Grace Hopper" />
        </AvatarGroup>
      </Panel>

      <Panel title="Accordion">
        <Accordion
          label="FAQ"
          type="single"
          defaultValue={["a"]}
          items={[
            { id: "a", title: "Is it free?", content: "Yes. MIT licensed, forever." },
            { id: "b", title: "Does it need Tailwind?", content: "The core library doesn't. It ships one CSS file." },
          ]}
        />
      </Panel>

      <Panel title="Steps">
        <Steps
          label="Getting started"
          current={2}
          steps={[
            { title: "Install", description: "Add the package." },
            { title: "Import styles", description: "Once, in your root layout." },
            { title: "Ship", description: "Compose components." },
          ]}
        />
      </Panel>
    </div>
  );
}
