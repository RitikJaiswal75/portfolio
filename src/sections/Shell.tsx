import { Button, Cluster, Container, NavBar, ThemeToggle } from "@ritik/ui";
import type { ReactNode } from "react";
import { profile } from "../content/profile";

const links = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  ...(import.meta.env.DEV ? [{ label: "Design system", href: "/system/" }] : []),
];

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <NavBar brand={profile.name} links={links} actions={<ThemeToggle />} />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="footer" id="contact">
        <Container>
          <h2 className="footer__title">Have a role or a problem worth talking about?</h2>
          <Cluster>
            <Button asChild><a href={`mailto:${profile.email}`}>{profile.email}</a></Button>
          </Cluster>
          <Cluster className="footer__links">
            {profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
          </Cluster>
          <p className="footer__meta">{profile.name}, {profile.location}.{import.meta.env.DEV && <> Built with its own <a href="/system/">design system</a>.</>}</p>
        </Container>
      </footer>
    </>
  );
}
