import * as Dialog from "@radix-ui/react-dialog";
import { useState, type ReactNode } from "react";
import { Button } from "./Button";
import { Container } from "./Layout";

export type NavLink = { label: string; href: string };

export function NavBar({ brand, homeHref = "/", links, actions }: { brand: string; homeHref?: string; links: readonly NavLink[]; actions?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="ui-navbar">
      <Container className="ui-navbar__inner">
        <a className="ui-navbar__brand" href={homeHref}>{brand}</a>
        <nav aria-label="Main" className="ui-navbar__links">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="ui-navbar__actions">
          {actions}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button variant="secondary" size="sm" className="ui-navbar__menu">Menu</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="ui-sheet__overlay" />
              <Dialog.Content className="ui-sheet" aria-describedby={undefined}>
                <Dialog.Title className="ui-sheet__title">Menu</Dialog.Title>
                <nav aria-label="Mobile">
                  {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
                </nav>
                <Dialog.Close asChild><Button variant="secondary">Close menu</Button></Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </Container>
    </header>
  );
}
