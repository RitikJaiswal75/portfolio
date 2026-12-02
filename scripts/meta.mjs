// Page titles and descriptions, shared by the prerender step and the dev server.
export const home = {
  canonical: "/",
  title: "Ritik Jaiswal | Senior Software Engineer, React and Vue",
  description: "Ritik Jaiswal is a Senior Software Engineer at Moody’s Analytics who builds frontend systems with React, Vue and TypeScript.",
};
export const system = {
  canonical: "/system/",
  title: "Design system | Ritik Jaiswal",
  description: "Tokens and accessible React components behind ritik.cc.",
};
export const fillMeta = (html, page) =>
  html
    .replaceAll("%TITLE%", page.title)
    .replaceAll("%DESCRIPTION%", page.description)
    .replaceAll("%CANONICAL%", `https://ritik.cc${page.canonical}`);
