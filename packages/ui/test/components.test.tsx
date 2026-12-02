import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { axe } from "vitest-axe";
import { Button, DotMeter, NavBar, Section, SegmentedControl, ThemeToggle, Timeline, TimelineItem } from "../src";

afterEach(cleanup);

describe("Button", () => {
  it("does not submit forms by default", () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("button");
  });
  it("can render an anchor", () => {
    render(<Button asChild><a href="/x">Open</a></Button>);
    expect(screen.getByRole("link", { name: "Open" }).className).toContain("ui-button");
  });
});

describe("DotMeter", () => {
  it.each([0, 2, 40, 100])("highlights exactly %i of 100 cells", (n) => {
    const { container } = render(<DotMeter highlighted={n} label="x" />);
    expect(container.querySelectorAll(".ui-dotmeter__cell--on")).toHaveLength(n);
  });
});

describe("SegmentedControl", () => {
  function Demo() {
    const [v, set] = useState<"a" | "b">("a");
    return <SegmentedControl label="Pick" value={v} onValueChange={set} options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} />;
  }
  it("keeps one option selected", async () => {
    render(<Demo />);
    const b = screen.getByRole("radio", { name: "B" });
    await userEvent.click(b);
    await userEvent.click(b);
    expect(b.getAttribute("aria-checked")).toBe("true");
  });
});

describe("ThemeToggle", () => {
  it("flips and persists the theme", async () => {
    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeTruthy();
  });
});

describe("accessibility", () => {
  it("composed components have no axe violations", async () => {
    const { container } = render(
      <>
        <NavBar brand="R" links={[{ label: "Work", href: "#work" }]} />
        <main>
          <h1>Title</h1>
          <Section title="Experience">
            <Timeline><TimelineItem title="Engineer" org="Acme" period="2024" /></Timeline>
            <DotMeter highlighted={2} label="2 of 100" />
          </Section>
        </main>
      </>,
    );
    const result = await axe(container);
    expect(result.violations).toEqual([]);
  });
});
