import * as T from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";
import { cx } from "../cx";

export const Tabs = T.Root;
export function TabsList({ className, ...props }: ComponentProps<typeof T.List>) {
  return <T.List className={cx("ui-tabs__list", className)} {...props} />;
}
export function TabsTrigger({ className, ...props }: ComponentProps<typeof T.Trigger>) {
  return <T.Trigger className={cx("ui-tabs__trigger", className)} {...props} />;
}
export function TabsContent({ className, ...props }: ComponentProps<typeof T.Content>) {
  return <T.Content className={cx("ui-tabs__content", className)} {...props} />;
}
