import { Button, Card, Cluster, Container, DotMeter, SegmentedControl, Section, Stat, StatGroup, Tabs, TabsContent, TabsList, TabsTrigger, Tag, Timeline, TimelineItem, color, radius, space, text, type ColorToken } from "@ritik/ui";
import { useState, type ReactNode } from "react";
import { Shell } from "../sections/Shell";

function Example({ name, code, children }: { name: string; code: string; children: ReactNode }) {
  return (
    <div className="example">
      <h3>{name}</h3>
      <Card className="example__stage">{children}</Card>
      <pre tabIndex={0} aria-label={`${name} code`}><code>{code}</code></pre>
    </div>
  );
}

function SegmentedDemo() {
  const [v, set] = useState<"day" | "week">("day");
  return <SegmentedControl label="Range" value={v} onValueChange={set} options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]} />;
}

export function System() {
  return (
    <Shell>
      <Container className="system-hero">
        <h1 className="hero__headline">The design system behind this site</h1>
        <p className="hero__summary">Everything here comes from <code>@ritik/ui</code>, a small React library with typed design tokens, light and dark themes, and accessible components. These examples are live.</p>
        <pre><code>{`import { Button } from "@ritik/ui";\nimport "@ritik/ui/styles.css";`}</code></pre>
      </Container>

      <Section title="Colour" intro="Each token has a light and a dark value. Text pairs are tested against WCAG AA.">
        <ul className="swatches">
          {(Object.keys(color.light) as ColorToken[]).map((k) => (
            <li key={k}>
              <span className="swatch" style={{ background: `var(--color-${k})` }} />
              <code>--color-{k}</code>
              <span className="muted">{color.light[k]} / {color.dark[k]}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type" intro="Bricolage Grotesque for headings, Instrument Sans for reading, JetBrains Mono for code.">
        <ul className="rows">
          {Object.entries(text).reverse().map(([k, v]) => (
            <li key={k}><code>--text-{k}</code><p className="specimen" style={{ fontSize: v, fontFamily: ["xl", "2xl", "3xl"].includes(k) ? "var(--font-display)" : undefined }}>Reliable by design</p></li>
          ))}
        </ul>
      </Section>

      <Section title="Space and shape">
        <ul className="scale">
          {Object.entries(space).sort(([a], [b]) => Number(a) - Number(b)).map(([k, v]) => (
            <li key={k}><code>--space-{k}</code><span className="bar" style={{ width: v }} /><span className="muted">{v}</span></li>
          ))}
        </ul>
        <Cluster className="radii">
          {Object.entries(radius).map(([k, v]) => <span key={k} className="radius" style={{ borderRadius: v }}>{k}</span>)}
        </Cluster>
      </Section>

      <Section title="Components">
        <Example name="Button" code={`<Button>Save changes</Button>\n<Button variant="secondary">Cancel</Button>\n<Button asChild variant="ghost"><a href="/">Home</a></Button>`}>
          <Cluster><Button>Save changes</Button><Button variant="secondary">Cancel</Button><Button asChild variant="ghost"><a href="/">Home</a></Button><Button disabled>Disabled</Button></Cluster>
        </Example>
        <Example name="Tag" code={`<Tag>React</Tag>\n<Tag tone="accent">Stable</Tag>\n<Tag tone="signal">Beta</Tag>`}>
          <Cluster><Tag>React</Tag><Tag tone="accent">Stable</Tag><Tag tone="signal">Beta</Tag></Cluster>
        </Example>
        <Example name="Segmented control" code={`<SegmentedControl label="Range" value={v} onValueChange={set}\n  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]} />`}>
          <SegmentedDemo />
        </Example>
        <Example name="Tabs" code={`<Tabs defaultValue="a">\n  <TabsList><TabsTrigger value="a">Usage</TabsTrigger></TabsList>\n  <TabsContent value="a">…</TabsContent>\n</Tabs>`}>
          <Tabs defaultValue="a">
            <TabsList aria-label="Example"><TabsTrigger value="a">Usage</TabsTrigger><TabsTrigger value="b">Keyboard</TabsTrigger></TabsList>
            <TabsContent value="a">Use tabs for parallel views of one thing.</TabsContent>
            <TabsContent value="b">Left and right arrows move between tabs.</TabsContent>
          </Tabs>
        </Example>
        <Example name="Stat" code={`<StatGroup>\n  <Stat value="12" label="components" />\n</StatGroup>`}>
          <StatGroup><Stat value="12" label="components" /><Stat value="2" label="themes" /></StatGroup>
        </Example>
        <Example name="Timeline" code={`<Timeline>\n  <TimelineItem current title="Second release" org="Example project" period="2026" />\n</Timeline>`}>
          <Timeline><TimelineItem current title="Second release" org="Example project" period="2026" /><TimelineItem title="First release" org="Example project" period="2025" /></Timeline>
        </Example>
        <Example name="Dot meter" code={`<DotMeter highlighted={40} label="40 of 100" />`}>
          <div className="meter-demo"><DotMeter highlighted={40} label="Example: 40 of 100" /></div>
        </Example>
      </Section>
    </Shell>
  );
}
