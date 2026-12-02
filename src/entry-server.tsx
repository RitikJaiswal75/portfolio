import { renderToString } from "react-dom/server";
import { themeScript } from "@ritik/ui";
import { pageFor } from "./App";
import { certifications, education, profile, skills } from "./content/profile";

export const render = (path: string) => renderToString(pageFor(path));
export { themeScript };
const person = {
  "@type": "Person",
  "@id": `${profile.url}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  description: profile.summary,
  worksFor: { "@type": "Organization", name: profile.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: "Prayagraj", addressCountry: "IN" },
  knowsAbout: skills.flatMap((g) => [...g.items]),
  url: profile.url,
  email: `mailto:${profile.email}`,
  image: `${profile.url}/images/portrait.jpg`,
  sameAs: profile.socials.map((s) => s.href),
  hasCredential: certifications,
};
// WebSite gives search results the site name; ProfilePage says the page is about this person.
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${profile.url}/#website`, url: `${profile.url}/`, name: profile.name },
    { "@type": "ProfilePage", url: `${profile.url}/`, isPartOf: { "@id": `${profile.url}/#website` }, mainEntity: person },
  ],
};
