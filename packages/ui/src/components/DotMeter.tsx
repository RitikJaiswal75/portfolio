import { cx } from "../cx";

export type DotMeterProps = {
  /** Number of cells, out of 100, that are highlighted. */
  highlighted: number;
  label: string;
};

/** One hundred cells, so a percentage can be counted instead of only read. */
export function DotMeter({ highlighted, label }: DotMeterProps) {
  const n = Math.max(0, Math.min(100, Math.round(highlighted)));
  return (
    <div className="ui-dotmeter" role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => {
        // 37 is coprime with 100: spreads highlighted cells evenly and deterministically.
        const on = (i * 37) % 100 < n;
        return <span key={i} className={cx("ui-dotmeter__cell", on && "ui-dotmeter__cell--on")} style={{ transitionDelay: `${(i % 10) * 18}ms` }} />;
      })}
    </div>
  );
}
