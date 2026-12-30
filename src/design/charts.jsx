import React, { useState } from "react";
import {
  ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar, LabelList,
  PieChart, Pie, Cell
} from "recharts";
import { Toolbar } from "./page";
import { DataTable } from "./table";
import { Button, EmptyState } from "./ui";

const axisText = { fill: "var(--ink-2)", fontSize: 13 };
const tooltipStyle = {
  cursor: { fill: "var(--paper)" },
  contentStyle: { border: "1px solid var(--line-strong)", borderRadius: 6, boxShadow: "none", fontSize: 13 },
  labelStyle: { color: "var(--ink)", fontWeight: 600 },
  itemStyle: { color: "var(--ink-2)" },
};

// A chart with the same figures available as a table. columns: DataTable columns.
function ChartPanel({ title, rows, columns, rowKey, emptyText, children }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section className="min-w-0">
      <Toolbar title={title}>
        {rows.length > 0 && (
          <Button size="sm" aria-label={`${title}: show as ${asTable ? "chart" : "table"}`} onClick={() => setAsTable(!asTable)}>
            {asTable ? "Show chart" : "Show table"}
          </Button>
        )}
      </Toolbar>
      {rows.length === 0 && <EmptyState title={emptyText} />}
      {rows.length > 0 && (asTable ? <DataTable columns={columns} rows={rows} rowKey={rowKey} /> : children)}
    </section>
  );
}

// Horizontal bars in one colour, each labelled with its value. tableRows: rows of the table, when they differ from the bars.
export function BarPanel({ title, rows, tableRows = rows, nameKey, valueKey, valueLabel, format = String, columns, rowKey = (row) => row[nameKey], emptyText, onSelect }) {
  return (
    <ChartPanel title={title} rows={rows.length > 0 ? tableRows : rows} columns={columns} rowKey={rowKey} emptyText={emptyText}>
      <div role="img" aria-label={`${title}: ${rows.map((row) => `${row[nameKey]} ${format(row[valueKey])}`).join(", ")}`}>
        <ResponsiveContainer width="100%" height={rows.length * 34 + 8}>
          <BarChart layout="vertical" data={rows} margin={{ top: 4, right: 72, bottom: 4, left: 0 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey={nameKey} width={180} interval={0} axisLine={{ stroke: "var(--line-strong)" }} tickLine={false} tick={axisText} />
            <Tooltip {...tooltipStyle} formatter={(value) => [format(value), valueLabel]} />
            <Bar
              dataKey={valueKey}
              fill="var(--graph)"
              barSize={18}
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
              onClick={onSelect && ((entry) => onSelect(entry.payload || entry))}
              style={onSelect && { cursor: "pointer" }}
            >
              <LabelList dataKey={valueKey} position="right" formatter={format} style={{ fill: "var(--ink)", fontSize: 13, fontWeight: 600 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartPanel>
  );
}

// rows: [{ month, count }]
export function MonthPanel({ rows }) {
  return (
    <ChartPanel
      title="Records by month"
      rows={rows}
      rowKey={(row) => row.month}
      emptyText="No dated records"
      columns={[
        { key: "month", header: "Month", cell: (row) => row.month },
        { key: "count", header: "Records", cell: (row) => row.count },
      ]}
    >
      <div role="img" aria-label={`Records by month: ${rows.map((row) => `${row.month} ${row.count}`).join(", ")}`}>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={rows} margin={{ top: 12, right: 24, bottom: 4, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--line)" />
            <XAxis dataKey="month" axisLine={{ stroke: "var(--line-strong)" }} tickLine={false} tick={axisText} minTickGap={24} />
            <YAxis width={40} allowDecimals={false} axisLine={false} tickLine={false} tick={axisText} />
            <Tooltip {...tooltipStyle} cursor={{ stroke: "var(--line-control)" }} formatter={(value) => [value, "Records"]} />
            <Area
              type="linear"
              dataKey="count"
              stroke="var(--graph-ink)"
              strokeWidth={2}
              fill="var(--graph)"
              fillOpacity={0.3}
              dot={rows.length <= 12 && { r: 4, fill: "var(--graph-ink)", fillOpacity: 1, stroke: "var(--sheet)", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartPanel>
  );
}

const MAX_SLICES = 5;
const sliceColors = ["var(--brand)", "var(--success)", "var(--analytics)", "var(--warning)", "var(--line-strong)"];
// The same meanings as Share in dashboard.jsx.
const toneColors = { good: "var(--success)", mid: "var(--warning)", bad: "var(--danger)", none: "var(--line-strong)" };

// Parts of a whole, with each value listed below. A row may set tone: 'good' | 'mid' | 'bad' | 'none'.
// Past five rows the smallest are drawn as "Others"; the table still lists every row.
export function PiePanel({ title, rows, tableRows = rows, nameKey, valueKey, format = String, columns, rowKey = (row) => row[nameKey], emptyText }) {
  let slices = rows.map((row) => ({ name: row[nameKey], value: Number(row[valueKey]) || 0, tone: row.tone }));
  if (slices.length > MAX_SLICES) {
    slices.sort((a, b) => b.value - a.value);
    const others = slices.slice(MAX_SLICES - 1).reduce((sum, slice) => sum + slice.value, 0);
    slices = [...slices.slice(0, MAX_SLICES - 1), { name: "Others", value: others, tone: "none" }];
  }
  slices = slices.map((slice, index) => ({ ...slice, color: toneColors[slice.tone] || sliceColors[index] }));
  const hasParts = slices.some((slice) => slice.value > 0);

  return (
    <ChartPanel title={title} rows={hasParts ? tableRows : []} columns={columns} rowKey={rowKey} emptyText={emptyText}>
      <div role="img" aria-label={`${title}: ${slices.map((slice) => `${slice.name} ${format(slice.value)}`).join(", ")}`}>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Tooltip {...tooltipStyle} formatter={(value, name) => [format(value), name]} />
            <Pie
              data={slices.filter((slice) => slice.value > 0)}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              startAngle={90}
              endAngle={-270}
              stroke="var(--sheet)"
              strokeWidth={2}
              isAnimationActive={false}
            >
              {slices.filter((slice) => slice.value > 0).map((slice) => <Cell key={slice.name} fill={slice.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="ds-share">
        <dl className="justify-center">
          {slices.map((slice) => (
            <div key={slice.name}>
              <dt style={{ "--tone": slice.color }}>{slice.name}</dt>
              <dd>{format(slice.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ChartPanel>
  );
}
