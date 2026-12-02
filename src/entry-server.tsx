import { renderToString } from "react-dom/server";
import { themeScript } from "@ritik/ui";
import { pageFor } from "./App";
import { certifications, education, profile } from "./content/profile";

export const render = (path: string) => renderToString(pageFor(path));
export { themeScript };
export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  url: profile.url,
  email: `mailto:${profile.email}`,
  image: `${profile.url}/images/portrait.jpg`,
  sameAs: profile.socials.map((s) => s.href),
  hasCredential: certifications,
};
