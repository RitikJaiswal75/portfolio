import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cx } from "../cx";

const button = cva("ui-button", {
  variants: {
    variant: { primary: "ui-button--primary", secondary: "ui-button--secondary", ghost: "ui-button--ghost" },
    size: { sm: "ui-button--sm", md: "ui-button--md", icon: "ui-button--icon" },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button> & {
    /** Render the child element (for example an anchor) with button styles. */
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { asChild, variant, size, className, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} type={asChild ? type : (type ?? "button")} className={cx(button({ variant, size }), className)} {...props} />;
});
