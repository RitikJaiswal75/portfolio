import * as ToggleGroup from "@radix-ui/react-toggle-group";

export type SegmentedControlProps<V extends string> = {
  label: string;
  value: V;
  options: ReadonlyArray<{ value: V; label: string }>;
  onValueChange: (value: V) => void;
};

/** Pick exactly one of a few options. Arrow keys move between them. */
export function SegmentedControl<V extends string>({ label, value, options, onValueChange }: SegmentedControlProps<V>) {
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      className="ui-segmented"
      value={value}
      // Radix emits "" when the active item is pressed again; keep the selection.
      onValueChange={(next) => next && onValueChange(next as V)}
    >
      {options.map((o) => (
        <ToggleGroup.Item key={o.value} value={o.value} className="ui-segmented__item">{o.label}</ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
