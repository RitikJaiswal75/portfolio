import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <article className={cx("ui-card", className)} {...props} />;
}

export function Tag({ className, tone = "neutral", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "accent" | "signal" }) {
  return <span className={cx("ui-tag", `ui-tag--${tone}`, className)} {...props} />;
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="ui-taglist" aria-label={label}>
      {items.map((item) => <li key={item}><Tag>{item}</Tag></li>)}
    </ul>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <div className="ui-stat">
      <dt className="ui-stat__label">{label}</dt>
      <dd className="ui-stat__value">{value}</dd>
    </div>
  );
}

export function StatGroup({ children }: { children: ReactNode }) {
  return <dl className="ui-statgroup">{children}</dl>;
}

export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="ui-timeline">{children}</ol>;
}

export type TimelineItemProps = {
  title: string;
  org: string;
  period: string;
  current?: boolean;
  children?: ReactNode;
};

export function TimelineItem({ title, org, period, current, children }: TimelineItemProps) {
  return (
    <li className={cx("ui-timeline__item", current && "ui-timeline__item--current")}>
      <p className="ui-timeline__period">{period}</p>
      <h3 className="ui-timeline__title">{title}</h3>
      <p className="ui-timeline__org">{org}</p>
      {children && <div className="ui-timeline__body">{children}</div>}
    </li>
  );
}
