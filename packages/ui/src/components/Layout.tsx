import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../cx";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("ui-container", className)} {...props} />;
}

export type SectionProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  title: ReactNode;
  intro?: ReactNode;
};

/** A page region with a labelled heading. Title column on the left, content on the right. */
export function Section({ title, intro, children, className, ...props }: SectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={cx("ui-section", className)} {...props}>
      <Container className="ui-section__grid">
        <header className="ui-section__header">
          <h2 id={headingId} className="ui-section__title">{title}</h2>
          {intro && <p className="ui-section__intro">{intro}</p>}
        </header>
        <div className="ui-section__body">{children}</div>
      </Container>
    </section>
  );
}

export function Cluster({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("ui-cluster", className)} {...props} />;
}
