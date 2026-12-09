import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';
import { Table, type TableCaption } from './Table.js';

export interface PropRow {
  name: string;
  /** Rendered in monospace, e.g. `string | undefined`. */
  type?: ReactNode;
  /** Rendered in monospace when present. */
  default?: ReactNode;
  required?: boolean;
  description?: ReactNode;
}

export interface PropsTableProps {
  rows: readonly PropRow[];
  /** Visible caption; also names the table. Defaults to `Props`. */
  caption?: TableCaption;
  hideCaption?: boolean;
  className?: string;
}

/** A props or fields reference table for API documentation. */
export function PropsTable({
  rows,
  caption = 'Props',
  hideCaption = false,
  className,
}: PropsTableProps) {
  return (
    <Table
      caption={caption}
      hideCaption={hideCaption}
      className={cn('braveui-props-table', className)}
    >
      <thead>
        <tr>
          <th scope="col">Prop</th>
          <th scope="col">Type</th>
          <th scope="col">Default</th>
          <th scope="col">Description</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <th scope="row">
              <code className="braveui-props-table__name">{row.name}</code>
              {row.required ? (
                <span className="braveui-props-table__required">required</span>
              ) : null}
            </th>
            <td>
              {row.type ? (
                <code className="braveui-props-table__type">{row.type}</code>
              ) : (
                <span className="braveui-props-table__muted">—</span>
              )}
            </td>
            <td>
              {row.default !== undefined ? (
                <code className="braveui-props-table__type">{row.default}</code>
              ) : (
                <span className="braveui-props-table__muted">—</span>
              )}
            </td>
            <td>{row.description}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
